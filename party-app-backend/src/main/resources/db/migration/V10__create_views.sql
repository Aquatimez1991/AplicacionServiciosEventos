-- Crear vistas útiles para consultas frecuentes

-- Vista para obtener información completa de proveedores con sus servicios
CREATE VIEW v_proveedores_servicios AS
SELECT 
    p.id as proveedor_id,
    p.nombre_empresa,
    p.descripcion as descripcion_proveedor,
    p.telefono_empresa,
    p.direccion_empresa,
    p.sitio_web,
    p.horario_atencion,
    p.especialidades,
    p.experiencia_anos,
    p.certificaciones,
    p.activo as proveedor_activo,
    u.nombre as nombre_contacto,
    u.apellido as apellido_contacto,
    u.email as email_contacto,
    u.telefono as telefono_contacto,
    COUNT(s.id) as total_servicios,
    COUNT(CASE WHEN s.activo = true THEN 1 END) as servicios_activos,
    AVG(s.precio) as precio_promedio,
    MIN(s.precio) as precio_minimo,
    MAX(s.precio) as precio_maximo
FROM proveedores p
LEFT JOIN usuarios u ON p.usuario_id = u.id
LEFT JOIN servicios s ON p.id = s.proveedor_id
GROUP BY p.id, p.nombre_empresa, p.descripcion, p.telefono_empresa, p.direccion_empresa, 
         p.sitio_web, p.horario_atencion, p.especialidades, p.experiencia_anos, p.certificaciones, 
         p.activo, u.nombre, u.apellido, u.email, u.telefono;

-- Vista para obtener información completa de pedidos
CREATE VIEW v_pedidos_completos AS
SELECT 
    ped.id as pedido_id,
    ped.fecha_evento,
    ped.hora_evento,
    ped.direccion_evento,
    ped.cantidad_personas,
    ped.precio_total,
    ped.estado,
    ped.notas_adicionales,
    ped.metodo_pago,
    ped.created_at as fecha_pedido,
    
    -- Información del usuario
    u.id as usuario_id,
    u.nombre as nombre_usuario,
    u.apellido as apellido_usuario,
    u.email as email_usuario,
    u.telefono as telefono_usuario,
    
    -- Información del proveedor
    p.id as proveedor_id,
    p.nombre_empresa,
    p.telefono_empresa,
    
    -- Información del servicio
    s.id as servicio_id,
    s.nombre as nombre_servicio,
    s.descripcion as descripcion_servicio,
    s.precio as precio_servicio,
    s.duracion,
    s.categoria,
    
    -- Información de reseña (si existe)
    r.calificacion,
    r.comentario as comentario_resena,
    r.fecha_resena
    
FROM pedidos ped
JOIN usuarios u ON ped.usuario_id = u.id
JOIN proveedores p ON ped.proveedor_id = p.id
JOIN servicios s ON ped.servicio_id = s.id
LEFT JOIN resenas r ON ped.id = r.pedido_id;

-- Vista para obtener estadísticas de proveedores
CREATE VIEW v_estadisticas_proveedores AS
SELECT 
    p.id as proveedor_id,
    p.nombre_empresa,
    p.activo,
    
    -- Estadísticas de servicios
    COUNT(s.id) as total_servicios,
    COUNT(CASE WHEN s.activo = true THEN 1 END) as servicios_activos,
    AVG(s.precio) as precio_promedio_servicios,
    
    -- Estadísticas de pedidos
    COUNT(ped.id) as total_pedidos,
    COUNT(CASE WHEN ped.estado = 'COMPLETADO' THEN 1 END) as pedidos_completados,
    COUNT(CASE WHEN ped.estado = 'CANCELADO' THEN 1 END) as pedidos_cancelados,
    SUM(ped.precio_total) as ingresos_totales,
    
    -- Estadísticas de reseñas
    COUNT(r.id) as total_resenas,
    AVG(r.calificacion) as calificacion_promedio,
    COUNT(CASE WHEN r.calificacion >= 4 THEN 1 END) as resenas_positivas,
    COUNT(CASE WHEN r.calificacion <= 2 THEN 1 END) as resenas_negativas
    
FROM proveedores p
LEFT JOIN servicios s ON p.id = s.proveedor_id
LEFT JOIN pedidos ped ON p.id = ped.proveedor_id
LEFT JOIN resenas r ON p.id = r.proveedor_id
GROUP BY p.id, p.nombre_empresa, p.activo;

-- Vista para obtener servicios con información del proveedor
CREATE VIEW v_servicios_proveedores AS
SELECT 
    s.id as servicio_id,
    s.nombre as nombre_servicio,
    s.descripcion as descripcion_servicio,
    s.precio,
    s.duracion,
    s.imagen,
    s.categoria,
    s.activo as servicio_activo,
    s.created_at as fecha_creacion_servicio,
    
    -- Información del proveedor
    p.id as proveedor_id,
    p.nombre_empresa,
    p.descripcion as descripcion_proveedor,
    p.telefono_empresa,
    p.direccion_empresa,
    p.sitio_web,
    p.horario_atencion,
    p.especialidades,
    p.experiencia_anos,
    p.certificaciones,
    p.activo as proveedor_activo,
    
    -- Información de contacto
    u.nombre as nombre_contacto,
    u.apellido as apellido_contacto,
    u.email as email_contacto,
    u.telefono as telefono_contacto,
    
    -- Estadísticas del servicio
    COUNT(ped.id) as total_pedidos,
    AVG(r.calificacion) as calificacion_promedio,
    COUNT(r.id) as total_resenas
    
FROM servicios s
JOIN proveedores p ON s.proveedor_id = p.id
JOIN usuarios u ON p.usuario_id = u.id
LEFT JOIN pedidos ped ON s.id = ped.servicio_id
LEFT JOIN resenas r ON s.id = r.servicio_id
GROUP BY s.id, s.nombre, s.descripcion, s.precio, s.duracion, s.imagen, s.categoria, 
         s.activo, s.created_at, p.id, p.nombre_empresa, p.descripcion, p.telefono_empresa, 
         p.direccion_empresa, p.sitio_web, p.horario_atencion, p.especialidades, 
         p.experiencia_anos, p.certificaciones, p.activo, u.nombre, u.apellido, u.email, u.telefono;

-- Vista para obtener notificaciones con información del destinatario
CREATE VIEW v_notificaciones_destinatarios AS
SELECT 
    n.id as notificacion_id,
    n.tipo,
    n.titulo,
    n.mensaje,
    n.leida,
    n.fecha_creacion,
    n.fecha_lectura,
    n.datos_adicionales,
    n.created_at,
    
    -- Información del usuario destinatario (si aplica)
    u.id as usuario_id,
    u.nombre as nombre_usuario,
    u.apellido as apellido_usuario,
    u.email as email_usuario,
    u.rol as rol_usuario,
    
    -- Información del proveedor destinatario (si aplica)
    p.id as proveedor_id,
    p.nombre_empresa,
    p.telefono_empresa,
    p.email as email_proveedor
    
FROM notificaciones n
LEFT JOIN usuarios u ON n.usuario_id = u.id
LEFT JOIN proveedores p ON n.proveedor_id = p.id;

-- Comentarios de las vistas
COMMENT ON VIEW v_proveedores_servicios IS 'Vista que muestra información completa de proveedores con estadísticas de sus servicios';
COMMENT ON VIEW v_pedidos_completos IS 'Vista que muestra información completa de pedidos con datos de usuario, proveedor y servicio';
COMMENT ON VIEW v_estadisticas_proveedores IS 'Vista que muestra estadísticas detalladas de proveedores';
COMMENT ON VIEW v_servicios_proveedores IS 'Vista que muestra servicios con información completa del proveedor';
COMMENT ON VIEW v_notificaciones_destinatarios IS 'Vista que muestra notificaciones con información del destinatario';
