-- Insertar datos de ejemplo para pruebas

-- Insertar usuarios de prueba
INSERT INTO usuarios (email, password, nombre, apellido, telefono, direccion, rol) VALUES
('usuario1@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Juan', 'Pérez', '+56912345678', 'Av. Providencia 123, Santiago', 'USER'),
('usuario2@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'María', 'González', '+56987654321', 'Av. Las Condes 456, Santiago', 'USER'),
('admin@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'Sistema', '+56911111111', 'Av. Libertador 789, Santiago', 'ADMIN');

-- Insertar proveedores de prueba
INSERT INTO proveedores (usuario_id, nombre_empresa, descripcion, telefono_empresa, direccion_empresa, sitio_web, horario_atencion, especialidades, experiencia_anos, certificaciones, activo) VALUES
(1, 'DJ Pro Events', 'Servicios profesionales de DJ para todo tipo de eventos', '+56912345678', 'Av. Providencia 123, Santiago', 'www.djproevents.cl', 'Lunes a Domingo 9:00-22:00', 'DJ, Música, Entretenimiento', 5, 'Certificación DJ Profesional', true),
(2, 'Decoraciones Elegantes', 'Decoración profesional para eventos sociales y corporativos', '+56987654321', 'Av. Las Condes 456, Santiago', 'www.decoracioneselegantes.cl', 'Lunes a Sábado 8:00-20:00', 'Decoración, Flores, Ambientación', 8, 'Certificación en Diseño de Eventos', true);

-- Insertar servicios de prueba
INSERT INTO servicios (proveedor_id, nombre, descripcion, precio, duracion, imagen, categoria, activo) VALUES
(1, 'DJ para Fiesta', 'Servicio completo de DJ con equipo profesional, música personalizada y animación', 150000.00, '4 horas', 'https://example.com/dj-fiesta.jpg', 'Música y Entretenimiento', true),
(1, 'Karaoke Profesional', 'Servicio de karaoke con amplia selección de canciones y equipo de sonido', 80000.00, '3 horas', 'https://example.com/karaoke.jpg', 'Música y Entretenimiento', true),
(2, 'Decoración Completa', 'Decoración completa para eventos incluyendo flores, luces y ambientación', 200000.00, '6 horas', 'https://example.com/decoracion.jpg', 'Decoración', true),
(2, 'Arreglos Florales', 'Arreglos florales personalizados para bodas y eventos especiales', 120000.00, '4 horas', 'https://example.com/flores.jpg', 'Decoración', true);

-- Insertar pedidos de prueba
INSERT INTO pedidos (usuario_id, proveedor_id, servicio_id, fecha_evento, hora_evento, direccion_evento, cantidad_personas, precio_total, estado, notas_adicionales, metodo_pago) VALUES
(1, 2, 3, '2024-12-25', '18:00:00', 'Av. Providencia 123, Santiago', 50, 200000.00, 'CONFIRMADO', 'Decoración navideña con luces', 'TRANSFERENCIA'),
(2, 1, 1, '2024-12-31', '20:00:00', 'Av. Las Condes 456, Santiago', 100, 150000.00, 'PENDIENTE', 'Música variada para fin de año', 'EFECTIVO');

-- Insertar reseñas de prueba
INSERT INTO resenas (usuario_id, proveedor_id, servicio_id, pedido_id, calificacion, comentario) VALUES
(1, 2, 3, 1, 5, 'Excelente servicio de decoración. Muy profesionales y puntuales. La decoración quedó perfecta para nuestra fiesta navideña.'),
(2, 1, 1, 2, 4, 'Muy buen DJ, música variada y ambiente agradable. Recomendado para eventos.');

-- Insertar notificaciones de prueba
INSERT INTO notificaciones (usuario_id, tipo, titulo, mensaje, datos_adicionales) VALUES
(1, 'PEDIDO_CONFIRMADO', 'Pedido Confirmado', 'Tu pedido de decoración para el 25 de diciembre ha sido confirmado', '{"pedido_id": 1, "fecha_evento": "2024-12-25"}'),
(2, 'PEDIDO_NUEVO', 'Nuevo Pedido', 'Has recibido un nuevo pedido de DJ para fin de año', '{"pedido_id": 2, "fecha_evento": "2024-12-31"}');

-- Insertar notificaciones para proveedores
INSERT INTO notificaciones (proveedor_id, tipo, titulo, mensaje, datos_adicionales) VALUES
(1, 'RESENA_NUEVA', 'Nueva Reseña', 'Has recibido una nueva reseña de 4 estrellas', '{"resena_id": 2, "calificacion": 4}'),
(2, 'RESENA_NUEVA', 'Nueva Reseña', 'Has recibido una nueva reseña de 5 estrellas', '{"resena_id": 1, "calificacion": 5}');
