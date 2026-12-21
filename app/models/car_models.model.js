module.exports = {
  "label": "Модель",
  "pk": [
    "model_id"
  ],
  "fields": {
    "model_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "brand_id": {
      "type": "BIGINT",
      "parent": "brands",
      "onDelete": "RESTRICT"
    },
    "model_name": {
      "type": "VARCHAR(100)"
    },
    "body_type": {
      "type": "VARCHAR(30)",
      "values": [
        "sedan",
        "hatchback",
        "wagon",
        "suv",
        "coupe",
        "van",
        "other"
      ]
    },
    "engine_type": {
      "type": "VARCHAR(30)",
      "values": [
        "petrol",
        "diesel",
        "hybrid",
        "electric",
        "other"
      ]
    },
    "transmission": {
      "type": "VARCHAR(20)",
      "values": [
        "manual",
        "automatic",
        "robotic",
        "cvt",
        "other"
      ]
    }
  }
};
