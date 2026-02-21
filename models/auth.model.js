const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName:{
         type:String,
         require:true
    },
    email:{
         type:String,
         require:true,
         unique: true,
         lowercase:true,
         trim:true,
    },
    password:{
        type:String,
        require:true,
    },
    mobile:{
         type: String,
        required: true,
        minlength: 10,
        maxlength: 10
    },
    address:{
        type: String,
        required: true,
    }

});
const User = mongoose.model("User",userSchema);
module.exports = User;