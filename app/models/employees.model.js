module.exports = {
  "label": "Сотрудник",
  "pk": [
    "employee_id"
  ],
  "fields": {
    "employee_id": {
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
    "job_title": {
      "type": "VARCHAR(60)"
    },
    "phone": {
      "type": "VARCHAR(30)",
      "nullable": true
    },
    "is_active": {
      "type": "BOOLEAN",
      "default": "TRUE"
    }
  }
};
