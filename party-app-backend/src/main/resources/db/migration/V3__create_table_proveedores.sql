-- Crear tabla de proveedores
CREATE TABLE proveedores (
    id BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT NOT NULL UNIQUE,
    nombre_negocio VARCHAR(200) NOT NULL,
    descripcion TEXT,
    categoria VARCHAR(100),
    rating DECIMAL(3,2) DEFAULT 0.00 CHECK (rating >= 0 AND rating <= 5),
    review_count INTEGER DEFAULT 0 CHECK (review_count >= 0),
    verificado BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Clave foránea
    CONSTRAINT fk_proveedores_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE
);

-- Crear índices
CREATE INDEX idx_proveedores_usuario_id ON proveedores(usuario_id);
CREATE INDEX idx_proveedores_categoria ON proveedores(categoria);
CREATE INDEX idx_proveedores_rating ON proveedores(rating);
CREATE INDEX idx_proveedores_verificado ON proveedores(verificado);
CREATE INDEX idx_proveedores_created_at ON proveedores(created_at);

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_proveedores_updated_at 
    BEFORE UPDATE ON proveedores 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Comentarios
COMMENT ON TABLE proveedores IS 'Tabla de proveedores de servicios';
COMMENT ON COLUMN proveedores.id IS 'Identificador único del proveedor';
COMMENT ON COLUMN proveedores.usuario_id IS 'Referencia al usuario proveedor';
COMMENT ON COLUMN proveedores.nombre_negocio IS 'Nombre del negocio del proveedor';
COMMENT ON COLUMN proveedores.descripcion IS 'Descripción del negocio';
COMMENT ON COLUMN proveedores.categoria IS 'Categoría principal del proveedor';
COMMENT ON COLUMN proveedores.rating IS 'Calificación promedio del proveedor (0-5)';
COMMENT ON COLUMN proveedores.review_count IS 'Número total de reseñas';
COMMENT ON COLUMN proveedores.verificado IS 'Indica si el proveedor está verificado';
COMMENT ON COLUMN proveedores.created_at IS 'Fecha de registro del proveedor';
COMMENT ON COLUMN proveedores.updated_at IS 'Fecha de última actualización';
