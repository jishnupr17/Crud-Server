// import json server

const JSONServer=require('json-server')


//create server for running json file

const CrudServer=JSONServer.create()
//import db.json
const router= JSONServer.router("db.json")

// create middleware

const middleware=JSONServer.defaults()
//define port number
const PORT=3000 

//use middleware json server
CrudServer.use(middleware)

//defines routes for client request
CrudServer.use(router)

// run serfor for client rquest
CrudServer.listen(PORT,()=>{
    console.log(`crudserver started at port :${PORT} and waiting for client request!!! `);
    
})

