const schema = require('./index');
const { DataTypes: D } = require('sequelize');
function sqlType(type) {
  const [name, a, b] = type.split(/[(),]/);
  if (name === 'VARCHAR') return D.STRING(+a);
  if (name === 'CHAR') return D.CHAR(+a);
  if (name === 'NUMERIC') return D.DECIMAL(+a,+b);
  return ({DATE:D.DATEONLY,TIMESTAMPTZ:D.DATE})[name] || D[name];
}
module.exports = db => {
  const models = {};
  for (const [table, spec] of Object.entries(schema)) {
    const attributes = {};
    for (const [name, col] of Object.entries(spec.fields)) {
      const field = { type: sqlType(col.type), allowNull: !!col.nullable,
        primaryKey: !!col.primaryKey, autoIncrement: !!col.autoIncrement, unique: !!col.unique };
      if (col.values) field.validate = { isIn: [col.values] };
      if (col.default !== undefined) {
        field.defaultValue = ({'now()':D.NOW, CURRENT_DATE:db.literal('CURRENT_DATE'),
          TRUE:true,'0':0,'30':30})[col.default] ?? col.default;
      }
      attributes[name] = field;
    }
    models[table] = db.define(table, attributes, { tableName: table });
  }
  return models;
};
