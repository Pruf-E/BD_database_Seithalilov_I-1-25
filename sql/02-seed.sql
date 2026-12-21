-- Демонстрационный снимок на 11 января 2025 года. Только для новой БД.
BEGIN;
INSERT INTO brands(name,country) VALUES ('Kia','Корея'),('Lada','Россия'),('Toyota','Япония');
INSERT INTO car_models(brand_id,model_name,body_type,engine_type,transmission) VALUES
 (1,'Rio','sedan','petrol','automatic'),(2,'Vesta','sedan','petrol','manual'),(3,'RAV4','suv','hybrid','cvt');
INSERT INTO customers(first_name,last_name,phone,email) VALUES
 ('Анна','Орлова','+70000000001','anna@example.org'),('Иван','Серов','+70000000002',NULL);
INSERT INTO employees(first_name,last_name,job_title) VALUES ('Олег','Петров','Менеджер');
INSERT INTO vehicles(model_id,vin,model_year,color,mileage_km,vehicle_status,received_at) VALUES
 (1,'DEMXA000000000001',2023,'Белый',15000,'sold','2025-01-03'),
 (1,'DEMXA000000000002',2024,'Чёрный',7000,'available','2025-01-04'),
 (2,'DEMXA000000000003',2025,'Серый',10,'reserved','2025-01-05'),
 (3,'DEMXA000000000004',2024,'Синий',4000,'available','2025-01-06');
INSERT INTO equipment_options(option_name,option_price) VALUES ('Подогрев сидений',20000),('Камера заднего вида',30000);
INSERT INTO vehicle_equipment VALUES (1,1,'2025-01-06'),(1,2,'2025-01-06'),(2,1,'2025-01-07');
INSERT INTO price_lists(name,valid_from,valid_to,status) VALUES ('Январь','2025-01-01','2025-01-31','closed'),('Февраль','2025-02-01','2025-02-28','closed');
INSERT INTO price_list_items VALUES (1,1,1600000),(1,2,1700000),(1,3,1550000),(1,4,3400000),(2,2,1650000);
INSERT INTO reservations(customer_id,vehicle_id,employee_id,reserved_at,expires_at,status) VALUES
 (1,1,1,'2025-01-10 10:00:00+03','2025-01-12 10:00:00+03','completed'),
 (2,3,1,'2025-01-10 12:00:00+03','2025-01-14 12:00:00+03','active');
INSERT INTO test_drives(customer_id,vehicle_id,employee_id,scheduled_at,status) VALUES (1,1,1,'2025-01-09 16:00:00+03','completed');
INSERT INTO sales(vehicle_id,customer_id,employee_id,reservation_id,sale_date,sale_price,status)
 VALUES (1,1,1,1,'2025-01-11 12:00:00+03',1550000,'signed');
INSERT INTO sale_payments(sale_id,payment_date,amount,method,status) VALUES
 (1,'2025-01-11 12:10:00+03',500000,'card','received'),
 (1,'2025-01-11 13:15:00+03',1050000,'bank_transfer','received');
COMMIT;
