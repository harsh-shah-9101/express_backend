const mongoose = require('mongoose');
require('dotenv').config();

const connectDb=async()=>{



  try{
    await mongoose.connect(process.env.MONGO_URL);
   console.log('database connected successfully');
  }catch(err){
    console.log('error while connecting to database',err);

  }
}


module.exports=connectDb;