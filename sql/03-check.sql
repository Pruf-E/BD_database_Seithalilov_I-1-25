SELECT count(*) AS tables_total FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE';
SELECT contype, count(*) FROM pg_constraint WHERE connamespace='public'::regnamespace AND contype IN ('f','p') GROUP BY contype ORDER BY contype;
SELECT s.sale_id,s.sale_price,sum(p.amount) AS paid,s.sale_price-sum(p.amount) AS balance FROM sales s JOIN sale_payments p ON p.sale_id=s.sale_id WHERE p.status='received' GROUP BY s.sale_id,s.sale_price;
-- Марка автомобиля
SELECT b.name FROM vehicles v JOIN car_models m ON m.model_id=v.model_id JOIN brands b ON b.brand_id=m.brand_id WHERE v.vehicle_id=1;
-- Карточка марки
SELECT b.* FROM vehicles v JOIN car_models m ON m.model_id=v.model_id JOIN brands b ON b.brand_id=m.brand_id WHERE v.vehicle_id=1;
-- Свободные машины марки
SELECT v.* FROM vehicles v JOIN car_models m ON m.model_id=v.model_id WHERE m.brand_id=1 AND v.vehicle_status='available' ORDER BY v.vehicle_id;
-- Установленные опции
SELECT o.* FROM equipment_options o JOIN vehicle_equipment e ON e.option_id=o.option_id WHERE e.vehicle_id=1 ORDER BY o.option_id;
-- Резервы клиента
SELECT r.* FROM reservations r WHERE r.customer_id=1 ORDER BY r.reservation_id;
-- Полученные платежи
SELECT p.* FROM sale_payments p WHERE p.sale_id=1 AND p.status='received' ORDER BY p.payment_id;
-- Состав прайс-листа
SELECT i.* FROM price_list_items i WHERE i.price_list_id=1 ORDER BY i.vehicle_id;
