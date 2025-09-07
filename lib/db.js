const mongoes=require("mongoose")
const dotenv=require("dotenv")
dotenv.config()


const connectDB=async( )=>{
try{
    await mongoes.connect(process.env.URL)
    console.log("DataBase Connect ...")
}
catch(error){
    console.error(error.message)
    process.exit(1)
}
}

module.exports=connectDB