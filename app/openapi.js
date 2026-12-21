const schema = require('./models'), routes=require('./routes');
const schemas={}, paths={};
const ref=name=>({$ref:'#/components/schemas/'+name});
for(const [t,{fields,pk}] of Object.entries(schema)) {
  const properties={}, input={}, update={}, required=[];
  for(const [k,c] of Object.entries(fields)){
    const info = {description:c.type+(c.parent?' → '+c.parent:'')};
    if(c.type==='BIGINT'||c.type.startsWith('NUMERIC'))
      info.oneOf=[{type:'string',pattern:c.type==='BIGINT'?'^[0-9]+$':'^-?[0-9]+([.][0-9]+)?$'},{type:c.type==='BIGINT'?'integer':'number'}];
    else if(c.type==='BOOLEAN') info.type='boolean';
    else if(c.type.endsWith('INT')||c.type==='INTEGER') info.type='integer';
    else {info.type='string'; if(c.type==='DATE') info.format='date';
      if(c.type==='TIMESTAMPTZ') info.format='date-time';
      if(c.values) info.enum=c.values;
      if(c.type.includes('CHAR')) info.maxLength=+c.type.match(/\d+/)[0];}
    if(c.nullable) {
      if(info.oneOf) info.oneOf.push({type:'string',nullable:true,enum:[null]});
      else info.nullable=true;
    }
    properties[k]=info;
    if(!c.autoIncrement){
      input[k]=info;
      if(!c.nullable && c.default===undefined) required.push(k);
      if(!pk.includes(k)) update[k]=info;
    }
  }
  schemas[t]={type:'object',properties};
  schemas[t+'Input']={type:'object',properties:input,additionalProperties:false,required};
  schemas[t+'Update']={type:'object',properties:update,additionalProperties:false,minProperties:1};
}
const names={findAll:'Список',findOne:'По ключу',create:'Создать',update:'Изменить поля',delete:'Удалить по ключу',deleteAll:'Удалить все записи'};
const content=s=>({'application/json':{schema:s}});
const parameter=(name,where,max,def)=>({name,in:where,required:where==='path',schema:{type:'integer',minimum:1,maximum:max,default:def}});
for(const r of routes){
  const t=r.table||r.path.split('/')[2], a=r.action;
  const path=r.path.replace(/:(\w+)/g,'{$1}');
  const parameters=[...r.path.matchAll(/:(\w+)/g)].map(m=>parameter(m[1],'path',Number.MAX_SAFE_INTEGER,1));
  if(a==='findAll') parameters.push(parameter('page','query',1000000,1),parameter('size','query',100,20));
  if(a==='deleteAll') parameters.push({name:'confirm',in:'query',required:true,schema:{type:'string',enum:['YES']}});
  let result=ref(r.model||t);
  if(r.path.endsWith('/brandname')) result={type:'object',properties:{name:{type:'string'}}};
  if(a==='findAll'||r.many) result={type:'array',items:result};
  if(a.startsWith('delete')) result={type:'object',properties:{deleted:{type:'integer'}}};
  const op={tags:[schema[t].label],summary:r.title||names[a],parameters,responses:{
    [a==='create'?201:200]:{description:'Успех',content:content(result)},
    400:{description:'Некорректные данные'},404:{description:'Запись не найдена'},
    409:{description:'Конфликт ключей'},500:{description:'Ошибка сервера'}}};
  if(a==='create'||a==='update'){
    op.requestBody={required:true,content:content(ref(t+(a==='create'?'Input':'Update')))};
    if(t==='brands') op.requestBody.content['application/json'].example={name:'Volvo',country:'Швеция'};
  }
  (paths[path]??={})[r.method]=op;
}
module.exports={openapi:'3.0.3',info:{title:'Автомобильный салон',version:'1.0.0'},paths,components:{schemas}};
