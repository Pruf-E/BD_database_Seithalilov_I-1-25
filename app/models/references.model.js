const schema = require('./index');
module.exports = models => {
  for (const [table, spec] of Object.entries(schema)) {
    for (const [foreignKey, col] of Object.entries(spec.fields)) {
      if (!col.parent) continue;
      const child = models[table], parent = models[col.parent];
      const options = { foreignKey, onDelete: col.onDelete, onUpdate: 'NO ACTION' };
      child.belongsTo(parent, { ...options, as: 'ref_' + col.parent });
      const inverse = col.unique ? 'hasOne' : 'hasMany';
      parent[inverse](child, { ...options, as: 'rows_' + table });
    }
  }
  function many(a, b, through, foreignKey, otherKey) {
    models[a].belongsToMany(models[b], { through:models[through], as:'linked_'+b,
      foreignKey, otherKey, timestamps:false, constraints:false });
  }
  many('vehicles','equipment_options','vehicle_equipment','vehicle_id','option_id');
  many('equipment_options','vehicles','vehicle_equipment','option_id','vehicle_id');
  many('vehicles','price_lists','price_list_items','vehicle_id','price_list_id');
  many('price_lists','vehicles','price_list_items','price_list_id','vehicle_id');
};
