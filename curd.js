
const mongoose=require('mongoose');
mongoose.connect('mongodb://localhost:27017/e-comm');
const schema=new mongoose.Schema(
    {name:String,
     brand:String,
     price:Number,
     category:String   
    }
);
const collection=mongoose.model('product',schema,'product');
const saveInDb=async ()=>
{
 const data=new collection(
    {
        name:"iphone 17 pro max",
        price:2100,
        brand:"apple",
        category:"mobile"
             
    });
    const result=await data.save();
    console.log(result);


}

saveInDb();
const updateInDb=async ()=>{
    let data=await collection.updateOne(
        {name:"Nubia"},
        {$set:{name:"Nubia Neo 2"}}
    );
    console.log(data);

}
updateInDb();
const deleteInDb=async ()=>{
    let data=await collection.deleteMany({name:"iphone 17 pro max"});
    console.log(data);
}
 deleteInDb();