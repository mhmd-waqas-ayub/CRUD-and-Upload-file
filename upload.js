const express=require('express');
const multer=require('multer');
const app=express();
const fileUpload=multer(
    {storage:multer.diskStorage(
        {destination:function(req,file,cb){
            cb(null,"upload")
        },
         filename: function(req,file,cb){
            cb(null,file.fieldname+"-"+Date.now()+".jpg")
//             product_image-1712345678901.jpg
// This prevents filename conflicts.
// Because if everyone uploaded a file called image.jpg, they would overwrite each other 💀
// So we add timestamp to make it unique.
 
    }
          
        }

    ) }
).single("user_file");
app.post("/upload",fileUpload,(req,resp)=>
 {
    resp.send("uploaded");
 }
)
app.listen(5000);
// const express = require('express');
// const multer = require('multer');
// const mongoose = require('mongoose');
// const fs = require("fs");
// const app = express();

// app.use(express.json());

// // MongoDB Connection
// mongoose.connect("mongodb://localhost:27017/e-comm");

// // Schema
// const productSchema = new mongoose.Schema({
//   name: String,
//   brand: String,
//   category: String,
//   image: String  // store file name
// });

// const Product = mongoose.model("product", productSchema);

// // Multer Storage Setup
// const storage = multer.diskStorage({
//   destination: function(req, file, cb) {
//     cb(null, "upload"); // folder must exist
//   },
//   filename: function(req, file, cb) {
//     cb(null, file.fieldname + "-" + Date.now() + ".jpg");
//   }
// });

// const upload = multer({ storage }).single("product_image");

// // Serve images to browser
// app.use("/images", express.static("upload"));


// // ✅ CREATE (Upload)
// app.post("/product", upload, async (req, resp) => {
//   const data = new Product({
//     name: req.body.name,
//     brand: req.body.brand,
//     category: req.body.category,
//     image: req.file.filename
//   });

//   await data.save();
//   resp.send("Product Uploaded ✅");
// });


// // ✅ READ (Get All)
// app.get("/products", async (req, resp) => {
//   const data = await Product.find();
//   resp.send(data);
// });


// // ✅ UPDATE (Replace Image)
// app.put("/product/:id", upload, async (req, resp) => {
//   const item = await Product.findById(req.params.id);

//   // delete old image
//   fs.unlinkSync("upload/" + item.image);

//   // update record
//   item.name = req.body.name;
//   item.brand = req.body.brand;
//   item.category = req.body.category;
//   item.image = req.file.filename;

//   await item.save();

//   resp.send("Product Updated ✅");
// });


// // ✅ DELETE (Image + Database Row)
// app.delete("/product/:id", async (req, resp) => {
//   const item = await Product.findById(req.params.id);

//   // delete file
//   fs.unlinkSync("upload/" + item.image);

//   await Product.deleteOne({ _id: req.params.id });

//   resp.send("Product Deleted ✅");
// });


// // Server
// app.listen(5000, () => {
//   console.log("✅ Server Running on http://localhost:5000");
// });