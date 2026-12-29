const {default: mongoose} = require("mongoose");

const authSchema = mongoose.Schema({
    authName:{
        type:String,
        required:true
    },
    authId:{
        type:String,
        required:true,
        unique:true
    }
})

exports.authSchema = authSchema;
                        
const Auth = mongoose.model("Auth", authSchema);
module.exports = Auth;
