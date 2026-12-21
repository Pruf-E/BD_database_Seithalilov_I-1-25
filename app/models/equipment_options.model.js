module.exports = {
  "label": "Опция",
  "pk": [
    "option_id"
  ],
  "fields": {
    "option_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "option_name": {
      "type": "VARCHAR(120)",
      "unique": true
    },
    "description": {
      "type": "TEXT",
      "nullable": true
    },
    "option_price": {
      "type": "NUMERIC(12,2)",
      "default": "0"
    }
  }
};
