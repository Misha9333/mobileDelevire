INSERT INTO order_statuses(code, title, sort_order) VALUES
('CREATED', 'Created', 10),
('CONFIRMED', 'Confirmed', 20),
('ASSIGNED', 'Assigned', 30),
('ACCEPTED', 'Accepted', 40),
('PICKED_UP', 'Picked up', 50),
('IN_TRANSIT', 'In transit', 60),
('DELIVERED', 'Delivered', 70),
('CANCELLED', 'Cancelled', 80)
ON CONFLICT (code) DO UPDATE SET title = EXCLUDED.title, sort_order = EXCLUDED.sort_order;

-- Demo users are created by Prisma seed because password hashing is application-level logic.
