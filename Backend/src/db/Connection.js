const mongoose=require('mongoose')
const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/merns39")
        console.log("database is connnected")
    }catch(error){
        console.log(`error while connecting to database ${error}`)

    }
};
module.exports=connectDB;