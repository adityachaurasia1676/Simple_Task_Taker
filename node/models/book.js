const {default: mongoose} = require("mongoose");

const BookSchema = mongoose.Schema({
    bookId:{
        type:String,
        required:true,
        unique:true
    },
    bookName:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    publisher:{
        type:String,
        required:true
    }
})

exports.BookSchema = BookSchema;

const Book = mongoose.model("Book", BookSchema);
module.exports = Book;