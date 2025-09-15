const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
    name : {
        type : String,
        required: true
    },
    age : {
        type : Number,
    },
    work : {
        type: String,
        enum : ["Chef", "Waiter","Manager"],
        required : true
    },
    mobile : {
        type : String,
        required : true,
        unique : false
    },
    email : {
        type : String,
        required : true,
        unique : false
    },
    address : {
        type : String,
    },
    salary : {
        type : Number,
        required : true
    }
});

// ✅ Create model with capital P
const Person = mongoose.model('Person', personSchema);

// ✅ Export correctly
module.exports = Person;
