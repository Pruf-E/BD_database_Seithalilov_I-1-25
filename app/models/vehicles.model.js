module.exports = {
  "label": "Автомобиль",
  "pk": [
    "vehicle_id"
  ],
  "fields": {
    "vehicle_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "model_id": {
      "type": "BIGINT",
      "parent": "car_models",
      "onDelete": "RESTRICT"
    },
    "vin": {
      "type": "CHAR(17)",
      "unique": true
    },
    "model_year": {
      "type": "SMALLINT"
    },
    "color": {
      "type": "VARCHAR(40)"
    },
    "mileage_km": {
      "type": "INTEGER",
      "default": "0"
    },
    "vehicle_status": {
      "type": "VARCHAR(20)",
      "default": "available",
      "values": [
        "available",
        "reserved",
        "sold",
        "service"
      ]
    },
    "received_at": {
      "type": "DATE",
      "default": "CURRENT_DATE"
    }
  }
};
