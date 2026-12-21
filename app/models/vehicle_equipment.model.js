module.exports = {
  "label": "Установка опции",
  "pk": [
    "vehicle_id",
    "option_id"
  ],
  "fields": {
    "vehicle_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "parent": "vehicles",
      "onDelete": "CASCADE"
    },
    "option_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "parent": "equipment_options",
      "onDelete": "RESTRICT"
    },
    "installed_at": {
      "type": "DATE",
      "nullable": true
    }
  }
};
