const mongoose=require("mongoose");
const connectdb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongoose Connected Successfully")
    }
    catch(error){
        console.error("Mongoose Connection failed:",error.message)
        process.exit(1);
    }
}
module.exports=connectdb;