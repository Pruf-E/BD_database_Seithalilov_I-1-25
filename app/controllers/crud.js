const schema = require('../models');
const fail = (status,message) => { throw Object.assign(new Error(message), { status }); };
function positive(value, max=Number.MAX_SAFE_INTEGER) {
  if (!/^[1-9]\d*$/.test(String(value)) || Number(value)>max) fail(400,'Недопустимый номер');
  return Number(value);
}
async function handle(route, repo, params, query, body) {
  const { table, action } = route;
  if (action === 'raw') {
    const rows = await repo.raw(route, positive(params.id));
    if (route.many) return [200,rows];
    if (!rows.length) fail(404,'Запись не найдена');
    return [200,rows[0]];
  }
  const { fields, pk } = schema[table];
  const where = {};
  for (const [key,val] of Object.entries(params)) where[key] = positive(val);
  if (action === 'findAll') {
    const page = positive(query.page ?? 1,1000000), size = positive(query.size ?? 20,100);
    return [200,await repo.list(table,pk,(page-1)*size,size)];
  }
  if (action === 'deleteAll') {
    if (query.confirm !== 'YES') fail(400,'Требуется confirm=YES');
    return [200,{deleted:await repo.remove(table,{})}];
  }
  if (['create','update'].includes(action)) {
    if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length)
      fail(400,'Передайте непустой объект JSON');
    for (const [name,v] of Object.entries(body)) {
      const col = Object.hasOwn(fields,name) && fields[name];
      if (!col || col.autoIncrement || (action === 'update' && pk.includes(name)))
        fail(400,'Неизвестное или неизменяемое поле: '+name);
      if (v === null && col.nullable) continue;
      if (v === null || typeof v === 'object' || (col.values && !col.values.includes(v)))
        fail(400,'Недопустимое значение: '+name);
      if (col.type === 'BIGINT') positive(v);
      if (/^(VARCHAR|CHAR|TEXT)/.test(col.type) &&
          (typeof v !== 'string' || v.length > Number(col.type.match(/\d+/)?.[0] ?? Infinity)))
        fail(400,'Ошибка строки: '+name);
      if (/^(SMALLINT|INTEGER)/.test(col.type) && !Number.isInteger(v)) fail(400,name);
      if (col.type.startsWith('NUMERIC') && !/^-?\d+(\.\d{1,2})?$/.test(String(v))) fail(400,name);
      if (col.type === 'BOOLEAN' && typeof v !== 'boolean') fail(400,name);
      if (/^(DATE|TIMESTAMP)/.test(col.type) && (typeof v !== 'string' || isNaN(Date.parse(v)))) fail(400,name);
    }
    if (action === 'create') {
      for (const [k,c] of Object.entries(fields))
        if (!c.nullable && !c.autoIncrement && c.default === undefined && !Object.hasOwn(body,k))
          fail(400,'Не хватает поля '+k);
      return [201,await repo.create(table,body)];
    }
  }
  let row;
  if (action === 'findOne') row=await repo.one(table,where);
  if (action === 'update') row=await repo.update(table,where,body);
  if (action === 'delete') row=(await repo.remove(table,where)) ? {deleted:1} : null;
  if (!row) fail(404,'Запись не найдена');
  return [200,row];
}
exports.run = async (...args) => {
  try { return await handle(...args); }
  catch(e) {
    if (e.status) return [e.status,{error:e.message}];
    const code = e.original?.code;
    if (['23505','23503'].includes(code) || /UNIQUE constraint|FOREIGN KEY constraint/.test(e.message))
      return [409,{error:'Повтор ключа или нарушение связи'}];
    if (code?.startsWith('22') || code?.startsWith('23') || /constraint|Validation/.test(e.message+e.name))
      return [400,{error:'Значение нарушает ограничение'}];
    console.error(e.message);
    return [500,{error:'Ошибка сервера'}];
  }
};
