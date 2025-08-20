-- Crear tabla de servicios
CREATE TABLE servicios (
    id BIGSERIAL PRIMARY KEY,
    proveedor_id BIGINT NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT NOT NULL,
    precio DECIMAL(10,2) NOT NULL CHECK (precio >= 0),
    duracion VARCHAR(100) NOT NULL,
    imagen VARCHAR(500),
    categoria VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Clave foránea
    CONSTRAINT fk_servicios_proveedor 
        FOREIGN KEY (proveedor_id) 
        REFERENCES proveedores(id) 
        ON DELETE CASCADE
);

-- Crear índices
CREATE INDEX idx_servicios_proveedor_id ON servicios(proveedor_id);
CREATE INDEX idx_servicios_categoria ON servicios(categoria);
CREATE INDEX idx_servicios_precio ON servicios(precio);
CREATE INDEX idx_servicios_activo ON servicios(activo);
CREATE INDEX idx_servicios_created_at ON servicios(created_at);
CREATE INDEX idx_servicios_nombre ON servicios(nombre);

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_servicios_updated_at 
    BEFORE UPDATE ON servicios 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Comentarios
COMMENT ON TABLE servicios IS 'Tabla de servicios ofrecidos por los proveedores';
COMMENT ON COLUMN servicios.id IS 'Identificador único del servicio';
COMMENT ON COLUMN servicios.proveedor_id IS 'Referencia al proveedor del servicio';
COMMENT ON COLUMN servicios.nombre IS 'Nombre del servicio';
COMMENT ON COLUMN servicios.descripcion IS 'Descripción detallada del servicio';
COMMENT ON COLUMN servicios.precio IS 'Precio del servicio en CLP';
COMMENT ON COLUMN servicios.duracion IS 'Duración estimada del servicio';
COMMENT ON COLUMN servicios.imagen IS 'URL de la imagen del servicio';
COMMENT ON COLUMN servicios.categoria IS 'Categoría del servicio';
COMMENT ON COLUMN servicios.activo IS 'Indica si el servicio está activo';
COMMENT ON COLUMN servicios.created_at IS 'Fecha de creación del servicio';
COMMENT ON COLUMN servicios.updated_at IS 'Fecha de última actualización';
