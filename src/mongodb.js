const mongoose=require("mongoose")

mongoose.connect("mongodb+srv://akash:akash410@cluster0.yihpyzf.mongodb.net/?appName=Cluster0")
.then(()=>{
    console.log("mongo connected")
})
.catch(()=>{
    console.log("failed to connect")
})


const LogInSchema= new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
   password:{
        type:String,
        required:true
    }
})


const collection=new mongoose.model("Collection1", LogInSchema)
module.exports=collection