-- Crear tabla de notificaciones
CREATE TABLE notificaciones (
    id BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT,
    proveedor_id BIGINT,
    tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('PEDIDO_NUEVO', 'PEDIDO_CONFIRMADO', 'PEDIDO_CANCELADO', 'PEDIDO_COMPLETADO', 'RESENA_NUEVA', 'SISTEMA')),
    titulo VARCHAR(200) NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN DEFAULT FALSE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_lectura TIMESTAMP,
    datos_adicionales JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Claves foráneas (opcionales)
    CONSTRAINT fk_notificaciones_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_notificaciones_proveedor 
        FOREIGN KEY (proveedor_id) 
        REFERENCES proveedores(id) 
        ON DELETE CASCADE,
    
    -- Restricción: al menos uno de usuario_id o proveedor_id debe estar presente
    CONSTRAINT chk_notificaciones_destinatario 
        CHECK (usuario_id IS NOT NULL OR proveedor_id IS NOT NULL)
);

-- Crear índices
CREATE INDEX idx_notificaciones_usuario_id ON notificaciones(usuario_id);
CREATE INDEX idx_notificaciones_proveedor_id ON notificaciones(proveedor_id);
CREATE INDEX idx_notificaciones_tipo ON notificaciones(tipo);
CREATE INDEX idx_notificaciones_leida ON notificaciones(leida);
CREATE INDEX idx_notificaciones_fecha_creacion ON notificaciones(fecha_creacion);
CREATE INDEX idx_notificaciones_usuario_leida ON notificaciones(usuario_id, leida);
CREATE INDEX idx_notificaciones_proveedor_leida ON notificaciones(proveedor_id, leida);

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_notificaciones_updated_at 
    BEFORE UPDATE ON notificaciones 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Comentarios
COMMENT ON TABLE notificaciones IS 'Tabla de notificaciones del sistema';
COMMENT ON COLUMN notificaciones.id IS 'Identificador único de la notificación';
COMMENT ON COLUMN notificaciones.usuario_id IS 'Referencia al usuario destinatario (opcional)';
COMMENT ON COLUMN notificaciones.proveedor_id IS 'Referencia al proveedor destinatario (opcional)';
COMMENT ON COLUMN notificaciones.tipo IS 'Tipo de notificación';
COMMENT ON COLUMN notificaciones.titulo IS 'Título de la notificación';
COMMENT ON COLUMN notificaciones.mensaje IS 'Mensaje de la notificación';
COMMENT ON COLUMN notificaciones.leida IS 'Indica si la notificación ha sido leída';
COMMENT ON COLUMN notificaciones.fecha_creacion IS 'Fecha de creación de la notificación';
COMMENT ON COLUMN notificaciones.fecha_lectura IS 'Fecha de lectura de la notificación';
COMMENT ON COLUMN notificaciones.datos_adicionales IS 'Datos adicionales en formato JSON';
COMMENT ON COLUMN notificaciones.created_at IS 'Fecha de creación del registro';
COMMENT ON COLUMN notificaciones.updated_at IS 'Fecha de última actualización';
