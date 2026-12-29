const { default: mongoose } = require("mongoose");

let addressSchema = mongoose.Schema({
   addressLine:{
    type:String,
    required:true
   },
   landMark:{
    type:String
   },
   city:{
    type:String,
    required:true
   },
   state:{
    type:String,
    required:true
   }
})

const Address = mongoose.model("Address",addressSchema);
module.exports = {addressSchema,Address}