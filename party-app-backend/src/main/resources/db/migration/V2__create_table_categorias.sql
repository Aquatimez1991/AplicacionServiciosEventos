-- Crear tabla de categorías
CREATE TABLE categorias (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    icono VARCHAR(100),
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices
CREATE INDEX idx_categorias_nombre ON categorias(nombre);
CREATE INDEX idx_categorias_activo ON categorias(activo);

-- Comentarios
COMMENT ON TABLE categorias IS 'Tabla de categorías de servicios';
COMMENT ON COLUMN categorias.id IS 'Identificador único de la categoría';
COMMENT ON COLUMN categorias.nombre IS 'Nombre de la categoría';
COMMENT ON COLUMN categorias.descripcion IS 'Descripción de la categoría';
COMMENT ON COLUMN categorias.icono IS 'Icono de la categoría';
COMMENT ON COLUMN categorias.activo IS 'Indica si la categoría está activa';
COMMENT ON COLUMN categorias.created_at IS 'Fecha de creación de la categoría';
