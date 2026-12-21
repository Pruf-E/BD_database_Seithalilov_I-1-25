const db = require('./db');
const { QueryTypes } = require('sequelize');
const models = require('./models/register')(db);
require('./models/references.model')(models);
module.exports = {
  list:(t,pk,offset,limit)=>models[t].findAll({order:pk.map(k=>[k,'ASC']),offset,limit}),
  one:(t,where)=>models[t].findOne({where}),
  create:(t,body)=>models[t].create(body),
  async update(t,where,body) {
    const [,rows] = await models[t].update(body,{where,returning:true});
    return rows[0];
  },
  remove:(t,where)=>models[t].destroy({where}),
  raw(q,id) {
    const options = {replacements:{id},type:QueryTypes.SELECT};
    if (!q.path.endsWith('/brandname')) {
      options.model = models[q.model];
      options.mapToModel = true;
    }
    return db.query(q.sql,options);
  }
};
