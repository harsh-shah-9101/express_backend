const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username:{
    type:String,
    required:true,
    unique:true
  },
  password:{
  type:String,
  required:true
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  role:{
    enum:['user','artist'],
    default:'user',
  }

})


const userModel = mongooose.model ('user',userSchema);

module.exports = userModel;