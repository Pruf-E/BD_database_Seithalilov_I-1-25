const assert=require('node:assert/strict'),http=require('node:http');
const demo=require('./demo')(), routes=require('./app/routes'), spec=require('./app/openapi');
const {once}=require('node:events');
(async()=>{
  demo.listen(0,'127.0.0.1'); await once(demo,'listening');
  const base='http://127.0.0.1:'+demo.address().port;
  let checks=0;
  async function check(method,path,code=200,body) {
    const res=await fetch(base+'/api/'+path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const result=await res.json();
    assert.equal(res.status,code,method+' '+path+' '+JSON.stringify(result)); checks++;
    console.log(method,path,code);return result;
  }
  assert.equal(routes.length,85);
  assert.equal(Object.values(spec.paths).reduce((n,a)=>n+Object.keys(a).length,0),85);
  for(const r of routes){
    assert(spec.paths[r.path.replace(/:(\w+)/g,'{$1}')][r.method]);
    if(r.method==='get'){
      const rows=await check('GET',r.path.slice(5).replace(/:\w+/g,'1'));
      if(Array.isArray(rows)) assert(rows.length>0);
    }
    if(r.action==='deleteAll') await check('DELETE',r.table,400);
  }
  for(const m of JSON.stringify(spec).matchAll(/"#\/components\/schemas\/(\w+)"/g)) assert(spec.components.schemas[m[1]]);
  assert.equal((await check('GET','vehicles/1/brandname')).name,'Kia');
  assert.equal((await check('GET','brands/1/available'))[0].vehicle_id,2);
  assert.equal((await check('GET','sales/1/payments')).reduce((n,r)=>n+Number(r.amount),0),1550000);
  assert.deepEqual((await check('GET','vehicles?page=2&size=2')).map(r=>r.vehicle_id),[3,4]);
  const b=await check('POST','brands',201,{name:'Volvo',country:'Швеция'});
  await check('POST','brands',409,{name:'Volvo'});
  assert.equal((await check('PUT','brands/'+b.brand_id,200,{name:'Volvo Cars'})).name,'Volvo Cars');
  await check('DELETE','brands/'+b.brand_id);
  await check('GET','brands/'+b.brand_id,404);
  await check('DELETE','brands/1',409);
  await check('GET','vehicles/0/brand',400);
  await check('GET','vehicles/999/brand',404);
  await check('GET','vehicles?size=101',400);
  await check('POST','sale_payments',400,{sale_id:1,amount:-10,method:'card'});
  await check('POST','vehicle_equipment',201,{vehicle_id:2,option_id:2});
  await check('PUT','vehicle_equipment/2/2',200,{installed_at:'2025-01-09'});
  await check('DELETE','vehicle_equipment/2/2');
  assert.equal((await check('DELETE','vehicle_equipment?confirm=YES')).deleted,3);
  console.log('OK: HTTP',checks,'/ OpenAPI',routes.length);
})().finally(()=>demo.close()).catch(e=>{console.error(e);process.exitCode=1;});
