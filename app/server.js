const db = require('./db');
const express = require('express'), swagger = require('swagger-ui-express');
const spec = require('swagger-jsdoc')({ definition:require('./openapi'), apis:[] });
const repo = require('./repository'), routes = require('./routes');
const { run } = require('./controllers/crud');
const app = express();
app.use(express.json({limit:'64kb'}));
app.get('/',(req,res)=>res.json({project:'Автомобильный салон',docs:'/api-docs/'}));
app.get('/openapi.json',(req,res)=>res.json(spec));
app.use('/api-docs',swagger.serve,swagger.setup(spec));
for (const r of routes) {
  app[r.method](r.path,async(req,res)=>{
    const [status,value] = await run(r,repo,req.params,req.query,req.body);
    res.status(status).json(value);
  });
}
app.use((err,req,res,next)=>res.status(err.status||500).json({error:'Ошибка запроса'}));
db.authenticate().then(()=>app.listen(Number(process.env.PORT||8080),()=>console.log('API готов')))
  .catch(e=>{console.error(e.message);process.exit(1);});
