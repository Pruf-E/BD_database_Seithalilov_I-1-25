module.exports = {
  "label": "Продажа",
  "pk": [
    "sale_id"
  ],
  "fields": {
    "sale_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "vehicle_id": {
      "type": "BIGINT",
      "unique": true,
      "parent": "vehicles",
      "onDelete": "RESTRICT"
    },
    "customer_id": {
      "type": "BIGINT",
      "parent": "customers",
      "onDelete": "RESTRICT"
    },
    "employee_id": {
      "type": "BIGINT",
      "nullable": true,
      "parent": "employees",
      "onDelete": "SET NULL"
    },
    "reservation_id": {
      "type": "BIGINT",
      "nullable": true,
      "unique": true,
      "parent": "reservations",
      "onDelete": "SET NULL"
    },
    "sale_date": {
      "type": "TIMESTAMPTZ",
      "default": "now()"
    },
    "sale_price": {
      "type": "NUMERIC(14,2)"
    },
    "status": {
      "type": "VARCHAR(16)",
      "default": "draft",
      "values": [
        "draft",
        "signed",
        "cancelled"
      ]
    }
  }
};
