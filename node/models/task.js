const { default: mongoose } = require("mongoose");

const taskSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    completed:{
        type:Boolean
    }
},{
    timestamps:true
})
const Task = mongoose.model("Task",taskSchema)
module.exports = Task;