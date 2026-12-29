const {default: mongoose} = require("mongoose")

const studentSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    Enrollment_No:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    books:{
        type:[String],
        default:[]
    },
    bookList:{
        type:[{
            bookID:String,
            bookName:String,
        }]
    }
}) 
exports.studentSchema = studentSchema;
const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
