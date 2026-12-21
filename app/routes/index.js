const schema = require('../models');
const routes = [];
for (const [table,{pk}] of Object.entries(schema)) {
  const path = '/api/'+table;
  const item = path + pk.map(k=>'/:'+k).join('');
  for (const [method,url,action] of [
    ['get',path,'findAll'],['post',path,'create'],['delete',path,'deleteAll'],
    ['get',item,'findOne'],['put',item,'update'],['delete',item,'delete']
  ]) routes.push({table,path:url,method,action});
}
module.exports = routes;

for (const q of require('../controllers/queries.json'))
  routes.push({...q,method:'get',action:'raw'});
