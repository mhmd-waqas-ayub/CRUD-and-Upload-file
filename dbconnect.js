const [MongoClient]=require('mongodb');
const url='mongodb://localhost:27017';
const dataBase='e-comm';
const client=new MongoClient(url);
async function dbConnection()
 { 
    let mgdb=await client.connect();
    let db=mgdb.db(dataBase);
    return collection=db.collection('product');


    
};
module.exports=dbConnection;