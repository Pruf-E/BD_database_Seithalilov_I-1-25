module.exports = {
  "label": "Платёж",
  "pk": [
    "payment_id"
  ],
  "fields": {
    "payment_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "sale_id": {
      "type": "BIGINT",
      "parent": "sales",
      "onDelete": "RESTRICT"
    },
    "payment_date": {
      "type": "TIMESTAMPTZ",
      "default": "now()"
    },
    "amount": {
      "type": "NUMERIC(14,2)"
    },
    "method": {
      "type": "VARCHAR(20)",
      "values": [
        "cash",
        "card",
        "bank_transfer",
        "credit"
      ]
    },
    "status": {
      "type": "VARCHAR(16)",
      "default": "received",
      "values": [
        "pending",
        "received",
        "failed",
        "refunded"
      ]
    },
    "external_reference": {
      "type": "VARCHAR(120)",
      "nullable": true,
      "unique": true
    }
  }
};
