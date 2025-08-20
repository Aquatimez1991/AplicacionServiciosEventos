-- Índices adicionales para optimizar consultas frecuentes

-- Índices compuestos para consultas complejas
CREATE INDEX idx_servicios_proveedor_categoria_activo ON servicios(proveedor_id, categoria, activo);
CREATE INDEX idx_servicios_categoria_precio ON servicios(categoria, precio);
CREATE INDEX idx_pedidos_usuario_estado ON pedidos(usuario_id, estado);
CREATE INDEX idx_pedidos_proveedor_estado ON pedidos(proveedor_id, estado);
CREATE INDEX idx_pedidos_fecha_estado ON pedidos(fecha_evento, estado);
CREATE INDEX idx_resenas_proveedor_calificacion_fecha ON resenas(proveedor_id, calificacion, fecha_resena);
CREATE INDEX idx_resenas_servicio_calificacion ON resenas(servicio_id, calificacion);
CREATE INDEX idx_notificaciones_tipo_fecha ON notificaciones(tipo, fecha_creacion);
CREATE INDEX idx_notificaciones_usuario_leida_fecha ON notificaciones(usuario_id, leida, fecha_creacion);
CREATE INDEX idx_notificaciones_proveedor_leida_fecha ON notificaciones(proveedor_id, leida, fecha_creacion);

-- Índices para búsquedas de texto
CREATE INDEX idx_usuarios_nombre_apellido ON usuarios(nombre, apellido);
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_proveedores_nombre_empresa ON proveedores(nombre_empresa);
CREATE INDEX idx_servicios_nombre ON servicios(nombre);
CREATE INDEX idx_categorias_nombre ON categorias(nombre);

-- Índices para consultas de fecha
CREATE INDEX idx_usuarios_created_at ON usuarios(created_at);
CREATE INDEX idx_proveedores_created_at ON proveedores(created_at);
CREATE INDEX idx_servicios_created_at ON servicios(created_at);
CREATE INDEX idx_pedidos_created_at ON pedidos(created_at);
CREATE INDEX idx_resenas_created_at ON resenas(created_at);
CREATE INDEX idx_notificaciones_created_at ON notificaciones(created_at);

-- Índices para consultas de estado y activo
CREATE INDEX idx_usuarios_activo ON usuarios(activo);
CREATE INDEX idx_proveedores_activo ON proveedores(activo);
CREATE INDEX idx_servicios_activo ON servicios(activo);
CREATE INDEX idx_categorias_activo ON categorias(activo);

-- Índices para consultas de rol
CREATE INDEX idx_usuarios_rol ON usuarios(rol);

-- Optimizaciones adicionales

-- Crear función para calcular estadísticas de proveedor
CREATE OR REPLACE FUNCTION calcular_estadisticas_proveedor(p_proveedor_id BIGINT)
RETURNS TABLE(
    total_servicios BIGINT,
    servicios_activos BIGINT,
    precio_promedio DECIMAL,
    total_pedidos BIGINT,
    pedidos_completados BIGINT,
    ingresos_totales DECIMAL,
    calificacion_promedio DECIMAL,
    total_resenas BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(s.id)::BIGINT as total_servicios,
        COUNT(CASE WHEN s.activo = true THEN 1 END)::BIGINT as servicios_activos,
        AVG(s.precio) as precio_promedio,
        COUNT(ped.id)::BIGINT as total_pedidos,
        COUNT(CASE WHEN ped.estado = 'COMPLETADO' THEN 1 END)::BIGINT as pedidos_completados,
        SUM(ped.precio_total) as ingresos_totales,
        AVG(r.calificacion) as calificacion_promedio,
        COUNT(r.id)::BIGINT as total_resenas
    FROM proveedores p
    LEFT JOIN servicios s ON p.id = s.proveedor_id
    LEFT JOIN pedidos ped ON p.id = ped.proveedor_id
    LEFT JOIN resenas r ON p.id = r.proveedor_id
    WHERE p.id = p_proveedor_id
    GROUP BY p.id;
END;
$$ LANGUAGE plpgsql;

-- Crear función para obtener servicios por categoría con paginación
CREATE OR REPLACE FUNCTION obtener_servicios_por_categoria(
    p_categoria VARCHAR,
    p_limit INTEGER DEFAULT 10,
    p_offset INTEGER DEFAULT 0
)
RETURNS TABLE(
    servicio_id BIGINT,
    nombre_servicio VARCHAR,
    descripcion_servicio TEXT,
    precio DECIMAL,
    duracion VARCHAR,
    imagen VARCHAR,
    proveedor_id BIGINT,
    nombre_empresa VARCHAR,
    calificacion_promedio DECIMAL,
    total_resenas BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        s.id as servicio_id,
        s.nombre as nombre_servicio,
        s.descripcion as descripcion_servicio,
        s.precio,
        s.duracion,
        s.imagen,
        p.id as proveedor_id,
        p.nombre_empresa,
        AVG(r.calificacion) as calificacion_promedio,
        COUNT(r.id)::BIGINT as total_resenas
    FROM servicios s
    JOIN proveedores p ON s.proveedor_id = p.id
    LEFT JOIN resenas r ON s.id = r.servicio_id
    WHERE s.categoria = p_categoria 
    AND s.activo = true 
    AND p.activo = true
    GROUP BY s.id, s.nombre, s.descripcion, s.precio, s.duracion, s.imagen, p.id, p.nombre_empresa
    ORDER BY calificacion_promedio DESC NULLS LAST, s.precio ASC
    LIMIT p_limit OFFSET p_offset;
END;
$$ LANGUAGE plpgsql;

-- Crear función para marcar notificaciones como leídas
CREATE OR REPLACE FUNCTION marcar_notificaciones_leidas(
    p_usuario_id BIGINT DEFAULT NULL,
    p_proveedor_id BIGINT DEFAULT NULL
)
RETURNS INTEGER AS $$
DECLARE
    notificaciones_actualizadas INTEGER;
BEGIN
    UPDATE notificaciones 
    SET leida = true, fecha_lectura = CURRENT_TIMESTAMP
    WHERE (p_usuario_id IS NOT NULL AND usuario_id = p_usuario_id)
       OR (p_proveedor_id IS NOT NULL AND proveedor_id = p_proveedor_id)
       AND leida = false;
    
    GET DIAGNOSTICS notificaciones_actualizadas = ROW_COUNT;
    RETURN notificaciones_actualizadas;
END;
$$ LANGUAGE plpgsql;

-- Crear función para obtener pedidos pendientes de un proveedor
CREATE OR REPLACE FUNCTION obtener_pedidos_pendientes_proveedor(p_proveedor_id BIGINT)
RETURNS TABLE(
    pedido_id BIGINT,
    fecha_evento DATE,
    hora_evento TIME,
    direccion_evento VARCHAR,
    cantidad_personas INTEGER,
    precio_total DECIMAL,
    nombre_usuario VARCHAR,
    apellido_usuario VARCHAR,
    telefono_usuario VARCHAR,
    nombre_servicio VARCHAR,
    notas_adicionales TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ped.id as pedido_id,
        ped.fecha_evento,
        ped.hora_evento,
        ped.direccion_evento,
        ped.cantidad_personas,
        ped.precio_total,
        u.nombre as nombre_usuario,
        u.apellido as apellido_usuario,
        u.telefono as telefono_usuario,
        s.nombre as nombre_servicio,
        ped.notas_adicionales
    FROM pedidos ped
    JOIN usuarios u ON ped.usuario_id = u.id
    JOIN servicios s ON ped.servicio_id = s.id
    WHERE ped.proveedor_id = p_proveedor_id
    AND ped.estado IN ('PENDIENTE', 'CONFIRMADO')
    ORDER BY ped.fecha_evento ASC, ped.hora_evento ASC;
END;
$$ LANGUAGE plpgsql;

-- Crear función para obtener historial de pedidos de un usuario
CREATE OR REPLACE FUNCTION obtener_historial_pedidos_usuario(p_usuario_id BIGINT)
RETURNS TABLE(
    pedido_id BIGINT,
    fecha_evento DATE,
    hora_evento TIME,
    precio_total DECIMAL,
    estado VARCHAR,
    nombre_empresa VARCHAR,
    nombre_servicio VARCHAR,
    calificacion INTEGER,
    comentario TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ped.id as pedido_id,
        ped.fecha_evento,
        ped.hora_evento,
        ped.precio_total,
        ped.estado,
        p.nombre_empresa,
        s.nombre as nombre_servicio,
        r.calificacion,
        r.comentario
    FROM pedidos ped
    JOIN proveedores p ON ped.proveedor_id = p.id
    JOIN servicios s ON ped.servicio_id = s.id
    LEFT JOIN resenas r ON ped.id = r.pedido_id
    WHERE ped.usuario_id = p_usuario_id
    ORDER BY ped.fecha_evento DESC, ped.hora_evento DESC;
END;
$$ LANGUAGE plpgsql;

-- Comentarios de las funciones
COMMENT ON FUNCTION calcular_estadisticas_proveedor(BIGINT) IS 'Calcula estadísticas completas de un proveedor';
COMMENT ON FUNCTION obtener_servicios_por_categoria(VARCHAR, INTEGER, INTEGER) IS 'Obtiene servicios de una categoría con paginación';
COMMENT ON FUNCTION marcar_notificaciones_leidas(BIGINT, BIGINT) IS 'Marca notificaciones como leídas para un usuario o proveedor';
COMMENT ON FUNCTION obtener_pedidos_pendientes_proveedor(BIGINT) IS 'Obtiene pedidos pendientes de un proveedor';
COMMENT ON FUNCTION obtener_historial_pedidos_usuario(BIGINT) IS 'Obtiene historial de pedidos de un usuario';
