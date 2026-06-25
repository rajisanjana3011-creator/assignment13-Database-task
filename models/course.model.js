const mongoose = require("mongoose");

// schema
const courseSchmea = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true  
    },
    price: {
        type: Number,
        required: true
    },
    isPublised: {
        type: Boolean,
        default: false
    }
});



const Courses = mongoose.model("Courses", courseSchmea);
module.exports = Courses;