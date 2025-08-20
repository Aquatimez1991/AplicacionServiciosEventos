-- Crear tabla de reseñas
CREATE TABLE resenas (
    id BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT NOT NULL,
    proveedor_id BIGINT NOT NULL,
    servicio_id BIGINT NOT NULL,
    pedido_id BIGINT NOT NULL,
    calificacion INTEGER NOT NULL CHECK (calificacion >= 1 AND calificacion <= 5),
    comentario TEXT,
    fecha_resena TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Claves foráneas
    CONSTRAINT fk_resenas_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_resenas_proveedor 
        FOREIGN KEY (proveedor_id) 
        REFERENCES proveedores(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_resenas_servicio 
        FOREIGN KEY (servicio_id) 
        REFERENCES servicios(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_resenas_pedido 
        FOREIGN KEY (pedido_id) 
        REFERENCES pedidos(id) 
        ON DELETE CASCADE,
    
    -- Restricción única: un usuario solo puede reseñar un pedido una vez
    CONSTRAINT uk_resenas_usuario_pedido UNIQUE (usuario_id, pedido_id)
);

-- Crear índices
CREATE INDEX idx_resenas_usuario_id ON resenas(usuario_id);
CREATE INDEX idx_resenas_proveedor_id ON resenas(proveedor_id);
CREATE INDEX idx_resenas_servicio_id ON resenas(servicio_id);
CREATE INDEX idx_resenas_pedido_id ON resenas(pedido_id);
CREATE INDEX idx_resenas_calificacion ON resenas(calificacion);
CREATE INDEX idx_resenas_fecha_resena ON resenas(fecha_resena);
CREATE INDEX idx_resenas_activo ON resenas(activo);
CREATE INDEX idx_resenas_proveedor_calificacion ON resenas(proveedor_id, calificacion);

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_resenas_updated_at 
    BEFORE UPDATE ON resenas 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Comentarios
COMMENT ON TABLE resenas IS 'Tabla de reseñas de servicios realizadas por los usuarios';
COMMENT ON COLUMN resenas.id IS 'Identificador único de la reseña';
COMMENT ON COLUMN resenas.usuario_id IS 'Referencia al usuario que realiza la reseña';
COMMENT ON COLUMN resenas.proveedor_id IS 'Referencia al proveedor reseñado';
COMMENT ON COLUMN resenas.servicio_id IS 'Referencia al servicio reseñado';
COMMENT ON COLUMN resenas.pedido_id IS 'Referencia al pedido reseñado';
COMMENT ON COLUMN resenas.calificacion IS 'Calificación del servicio (1-5 estrellas)';
COMMENT ON COLUMN resenas.comentario IS 'Comentario de la reseña';
COMMENT ON COLUMN resenas.fecha_resena IS 'Fecha de la reseña';
COMMENT ON COLUMN resenas.activo IS 'Indica si la reseña está activa';
COMMENT ON COLUMN resenas.created_at IS 'Fecha de creación de la reseña';
COMMENT ON COLUMN resenas.updated_at IS 'Fecha de última actualización';
