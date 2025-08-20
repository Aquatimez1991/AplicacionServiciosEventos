-- Crear tabla de pedidos
CREATE TABLE pedidos (
    id BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT NOT NULL,
    proveedor_id BIGINT NOT NULL,
    servicio_id BIGINT NOT NULL,
    fecha_evento DATE NOT NULL,
    hora_evento TIME NOT NULL,
    direccion_evento VARCHAR(500) NOT NULL,
    cantidad_personas INTEGER NOT NULL CHECK (cantidad_personas > 0),
    precio_total DECIMAL(10,2) NOT NULL CHECK (precio_total >= 0),
    estado VARCHAR(50) NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN ('PENDIENTE', 'CONFIRMADO', 'EN_PROCESO', 'COMPLETADO', 'CANCELADO')),
    notas_adicionales TEXT,
    metodo_pago VARCHAR(50) NOT NULL DEFAULT 'TRANSFERENCIA' CHECK (metodo_pago IN ('TRANSFERENCIA', 'EFECTIVO', 'TARJETA')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Claves foráneas
    CONSTRAINT fk_pedidos_usuario 
        FOREIGN KEY (usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_pedidos_proveedor 
        FOREIGN KEY (proveedor_id) 
        REFERENCES proveedores(id) 
        ON DELETE CASCADE,
    CONSTRAINT fk_pedidos_servicio 
        FOREIGN KEY (servicio_id) 
        REFERENCES servicios(id) 
        ON DELETE CASCADE
);

-- Crear índices
CREATE INDEX idx_pedidos_usuario_id ON pedidos(usuario_id);
CREATE INDEX idx_pedidos_proveedor_id ON pedidos(proveedor_id);
CREATE INDEX idx_pedidos_servicio_id ON pedidos(servicio_id);
CREATE INDEX idx_pedidos_fecha_evento ON pedidos(fecha_evento);
CREATE INDEX idx_pedidos_estado ON pedidos(estado);
CREATE INDEX idx_pedidos_created_at ON pedidos(created_at);
CREATE INDEX idx_pedidos_estado_fecha ON pedidos(estado, fecha_evento);

-- Crear trigger para actualizar updated_at
CREATE TRIGGER update_pedidos_updated_at 
    BEFORE UPDATE ON pedidos 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Comentarios
COMMENT ON TABLE pedidos IS 'Tabla de pedidos de servicios realizados por los usuarios';
COMMENT ON COLUMN pedidos.id IS 'Identificador único del pedido';
COMMENT ON COLUMN pedidos.usuario_id IS 'Referencia al usuario que realiza el pedido';
COMMENT ON COLUMN pedidos.proveedor_id IS 'Referencia al proveedor del servicio';
COMMENT ON COLUMN pedidos.servicio_id IS 'Referencia al servicio solicitado';
COMMENT ON COLUMN pedidos.fecha_evento IS 'Fecha del evento';
COMMENT ON COLUMN pedidos.hora_evento IS 'Hora del evento';
COMMENT ON COLUMN pedidos.direccion_evento IS 'Dirección donde se realizará el evento';
COMMENT ON COLUMN pedidos.cantidad_personas IS 'Cantidad de personas para el evento';
COMMENT ON COLUMN pedidos.precio_total IS 'Precio total del pedido en CLP';
COMMENT ON COLUMN pedidos.estado IS 'Estado actual del pedido';
COMMENT ON COLUMN pedidos.notas_adicionales IS 'Notas adicionales del cliente';
COMMENT ON COLUMN pedidos.metodo_pago IS 'Método de pago seleccionado';
COMMENT ON COLUMN pedidos.created_at IS 'Fecha de creación del pedido';
COMMENT ON COLUMN pedidos.updated_at IS 'Fecha de última actualización';
