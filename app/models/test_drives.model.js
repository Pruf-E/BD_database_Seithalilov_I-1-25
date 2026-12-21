module.exports = {
  "label": "Тест-драйв",
  "pk": [
    "test_drive_id"
  ],
  "fields": {
    "test_drive_id": {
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
    "scheduled_at": {
      "type": "TIMESTAMPTZ"
    },
    "duration_minutes": {
      "type": "SMALLINT",
      "default": "30"
    },
    "status": {
      "type": "VARCHAR(16)",
      "default": "scheduled",
      "values": [
        "scheduled",
        "completed",
        "cancelled",
        "no_show"
      ]
    },
    "notes": {
      "type": "TEXT",
      "nullable": true
    }
  }
};
