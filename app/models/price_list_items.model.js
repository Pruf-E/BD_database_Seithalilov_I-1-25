module.exports = {
  "label": "Позиция прайса",
  "pk": [
    "price_list_id",
    "vehicle_id"
  ],
  "fields": {
    "price_list_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "parent": "price_lists",
      "onDelete": "CASCADE"
    },
    "vehicle_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "parent": "vehicles",
      "onDelete": "RESTRICT"
    },
    "sale_price": {
      "type": "NUMERIC(14,2)"
    }
  }
};
