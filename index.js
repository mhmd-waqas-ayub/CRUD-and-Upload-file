const express = require('express');
require('./config.js');
const product = require('./product.js');
// const mongodb = require('mongodb');
const app = express();

app.use(express.json());

// app.post("/create",async(req, resp) => {
//     const result=await product.collection.insertOne(req.body);
//     resp.send(result);
// });
// app.get("/show",async(req,resp)=>{
//     const result=await product.collection.find({}).toArray();
//     resp.send(result);
// });
// app.delete("/delete/:id",async(req,resp)=>{
//     const id=req.params.id;
//     const result=await product.collection.deleteOne({_id:new mongodb.ObjectId(id)});
//     resp.send(result);
// });
// app.put("/update/:id", async (req, resp) => {
//   const result = await product.updateOne(
//     { _id: req.params.id },
//     { $set: req.body }
//   );
//   resp.send(result);
//   console.log(req.body);
// });
app .get("/search/:key",async (req,resp)=>
  {
    let key=req.params.key.trim();
    console.log(req.params.key);
    let data=await product.find(
      {
        "$or":[
          ...(isNaN(key) ? [] : [{ price: Number(key) }]),
          // If key is not a number	return [] (we ignore price search)
         // If key is a number	return [{ price: Number(key) }] (we add price search)
          {"name":{$regex:req.params.key}},
          {"brand":{$regex:req.params.key}},
           {"category":{$regex:req.params.key}}
        
         
        ]
      }
    );
    resp.send(data);

  }
)

// app.listen(5000);

// app.post("/create", async (req, resp) => {
//   try {
//     const data = new Product(req.body);
//     const result = await data.save();
//     resp.send(result);
//   } catch (err) {
//     resp.send({ error: err.message });
//   }
// });

// // ✅ READ ALL (GET)
// app.get("/show", async (req, resp) => {
//   const result = await Product.find();
//   resp.send(result);
// });

// // ✅ UPDATE BY ID (PUT)
// app.put("/update/:id", async (req, resp) => {
//   try {
//     const result = await Product.updateOne(
//       { _id: req.params.id },
//       { $set: req.body }
//     );
//     resp.send(result);
//   } catch (err) {
//     resp.send({ error: err.message });
//   }
// });

// // ✅ DELETE BY ID (DELETE)
// app.delete("/delete/:id", async (req, resp) => {
//   try {
//     const result = await Product.deleteOne({ _id: req.params.id });
//     resp.send(result);
//   } catch (err) {
//     resp.send({ error: err.message });
//   }
// });
