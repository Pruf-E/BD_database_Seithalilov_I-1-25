module.exports = {
  "label": "Клиент",
  "pk": [
    "customer_id"
  ],
  "fields": {
    "customer_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "first_name": {
      "type": "VARCHAR(80)"
    },
    "last_name": {
      "type": "VARCHAR(100)"
    },
    "phone": {
      "type": "VARCHAR(30)"
    },
    "email": {
      "type": "VARCHAR(254)",
      "nullable": true
    },
    "created_at": {
      "type": "TIMESTAMPTZ",
      "default": "now()"
    }
  }
};
