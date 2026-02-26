const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName:{
         type:String,
         required:true
    },
    email:{
         type:String,
         required:true,
         unique: true,
         lowercase:true,
         trim:true,
    },
    password:{
        type:String,
        required:true,
    },
    otp:{
        type:"String",
        required:true,
    },
    otpExpiry:{
        type:Date,
    },
    isVerified:{
        type:Boolean,
        default:false,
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

},  {timestamps:true});

const User = mongoose.model("User",userSchema);
module.exports = User;