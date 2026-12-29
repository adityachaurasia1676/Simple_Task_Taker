const studentModel = require('../models/student');
const { authSchema } = require('../models/auth');
const { BookSchema } = require('../models/book');

exports.studentModel = studentModel;
exports.authSchema = authSchema;
exports.BookSchema = BookSchema;

exports.bookIssue = async function (req, res) {
    try {
        const id = req.params.id;
        await studentModel.updateOne(
            {
                _id : id
            },
            {
                $push: { books: req.body.bookId }
            }
        )
    } catch (error) {
        console.error(error);       
    }
}

exports.bookReturn = async function (req, res) {
    try {
        const id = req.params.id;
        await studentModel.updateOne(
            {
                _id : id
            },
            {
                $pull: { books: req.body.bookId }
            }
        )
    } catch (error) {
        console.error(error);       
    }
}