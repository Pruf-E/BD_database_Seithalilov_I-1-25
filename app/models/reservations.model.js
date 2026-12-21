module.exports = {
  "label": "Резерв",
  "pk": [
    "reservation_id"
  ],
  "fields": {
    "reservation_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "customer_id": {
      "type": "BIGINT",
      "parent": "customers",
      "onDelete": "RESTRICT"
    },
    "vehicle_id": {
      "type": "BIGINT",
      "parent": "vehicles",
      "onDelete": "RESTRICT"
    },
    "employee_id": {
      "type": "BIGINT",
      "nullable": true,
      "parent": "employees",
      "onDelete": "SET NULL"
    },
    "reserved_at": {
      "type": "TIMESTAMPTZ",
      "default": "now()"
    },
    "expires_at": {
      "type": "TIMESTAMPTZ"
    },
    "status": {
      "type": "VARCHAR(16)",
      "default": "active",
      "values": [
        "active",
        "completed",
        "cancelled",
        "expired"
      ]
    }
  }
};
