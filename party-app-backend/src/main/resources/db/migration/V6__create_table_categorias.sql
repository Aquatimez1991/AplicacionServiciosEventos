-- Crear tabla de categorías
CREATE TABLE categorias (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    icono VARCHAR(100),
    color VARCHAR(7) DEFAULT '#007bff',
    activo BOOLEAN DEFAULT TRUE,
    orden INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices
CREATE INDEX idx_categorias_nombre ON categorias(nombre);
CREATE INDEX idx_categorias_activo ON categorias(activo);
CREATE INDEX idx_categorias_orden ON categorias(orden);
CREATE INDEX idx_categorias_created_at ON categorias(created_at);

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_categorias_updated_at 
    BEFORE UPDATE ON categorias 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insertar categorías por defecto
INSERT INTO categorias (nombre, descripcion, icono, color, orden) VALUES
('Música y Entretenimiento', 'Servicios de música, DJ, karaoke y entretenimiento', 'music', '#e74c3c', 1),
('Decoración', 'Servicios de decoración para eventos', 'palette', '#9b59b6', 2),
('Catering', 'Servicios de comida y bebidas', 'utensils', '#f39c12', 3),
('Fotografía y Video', 'Servicios de fotografía y videografía', 'camera', '#3498db', 4),
('Animación', 'Servicios de animación y entretenimiento infantil', 'smile', '#2ecc71', 5),
('Transporte', 'Servicios de transporte para eventos', 'car', '#34495e', 6),
('Limpieza', 'Servicios de limpieza post-evento', 'broom', '#95a5a6', 7),
('Otros', 'Otros servicios para eventos', 'ellipsis-h', '#7f8c8d', 8);

-- Comentarios
COMMENT ON TABLE categorias IS 'Tabla de categorías de servicios';
COMMENT ON COLUMN categorias.id IS 'Identificador único de la categoría';
COMMENT ON COLUMN categorias.nombre IS 'Nombre de la categoría';
COMMENT ON COLUMN categorias.descripcion IS 'Descripción de la categoría';
COMMENT ON COLUMN categorias.icono IS 'Icono representativo de la categoría';
COMMENT ON COLUMN categorias.color IS 'Color representativo de la categoría (hex)';
COMMENT ON COLUMN categorias.activo IS 'Indica si la categoría está activa';
COMMENT ON COLUMN categorias.orden IS 'Orden de visualización de la categoría';
COMMENT ON COLUMN categorias.created_at IS 'Fecha de creación de la categoría';
COMMENT ON COLUMN categorias.updated_at IS 'Fecha de última actualización';
