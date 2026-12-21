module.exports = {
  "label": "Марка",
  "pk": [
    "brand_id"
  ],
  "fields": {
    "brand_id": {
      "type": "BIGINT",
      "primaryKey": true,
      "autoIncrement": true
    },
    "name": {
      "type": "VARCHAR(100)",
      "unique": true
    },
    "country": {
      "type": "VARCHAR(80)",
      "nullable": true
    },
    "website": {
      "type": "TEXT",
      "nullable": true
    }
  }
};
