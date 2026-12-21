module.exports = {
  "label": "Прайс-лист",
  "pk": [
    "price_list_id"
  ],
  "fields": {
    "price_list_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "name": {
      "type": "VARCHAR(120)"
    },
    "valid_from": {
      "type": "DATE"
    },
    "valid_to": {
      "type": "DATE",
      "nullable": true
    },
    "status": {
      "type": "VARCHAR(12)",
      "default": "draft",
      "values": [
        "draft",
        "active",
        "closed"
      ]
    }
  }
};
