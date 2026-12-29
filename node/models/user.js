const { default: mongoose } = require("mongoose");
const { addressSchema } = require("./address");


const userSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    gender:{
        type:String
    },
    age:{
        type:Number
    },
    address:{
        type:[addressSchema]

    }
})

const User = mongoose.model("User",userSchema);
module.exports = User