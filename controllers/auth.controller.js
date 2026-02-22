
const User = require("../models/auth.model");
const Task = require("../models/task.model");
const transporeter=require("../config/mailer");
const otpGenerator = require("otp-generator")
const bcrypt = require("bcryptjs");
const jwt=require("jsonwebtoken");

registerUser= async(req,res)=>{
   try{
   const {fullName,email,password,mobile,address} =  req.body;
    const hashedPass = await bcrypt.hash(password,10);
       const newUser = new User({
             fullName:fullName,
             email:email,
             password:hashedPass,
             mobile:mobile,
             address:address,
       })
        await newUser.save()

    const token =jwt.sign(
        {id:newUser._id},
        process.env.JWT_SECRET,
        {expiresIn:"48h"}
    )

    return res.status(200).json({
        message:"User Register Successfully",
        token:token
    });

        
   }catch(err){
         console.log(err)
       return res.status(500).json({
            message:"Error registerin user"
       });
   }
};

loginUser=async(req,res)=>{
   try{
     const {email,password} = req.body;
     const user = await User.findOne({email});
     if(!user){
        return res.status(400).json({
            message:"User this email Not found"
        })
     }
     const isMatch = await bcrypt.compare(password, user.password);
     if(!isMatch){
        return res.status(400).json({
            message:"Wrong Passwored For Login!!"
        })
     }

     const token= jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"48h"}
     );

     res.json({
        message:"Login Successfully",
        token:token,
     });

   }catch(err){
    console.log(err);
       return res.status(400).json({
        message:"Error is Occcur Login"
       })
   }
}

deleteUser= async(req,res)=>{
    try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(200).json({
            message:"User Not Found"
        })
    }

    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
     
        return res.status(400).json({
            message:"Invaild Password"
        })
    }

       const userDelete =await User.deleteOne({email});
        console.log(userDelete);

    return res.status(200).json({
        message:"Delete Successfully"
    })
}catch(err){
    console.log(err);
    return res.status(400).json({
        message:"Error is occur Deletion"
    })
}


}

getProfile = async (req, res) => {
    try {
        
       const userId = req.user.id;

        const user = await User.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            message: "User Data Fetched Successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};


sendOtp =async (req,res) => {
    try{
        const {email} = req.body;

        const user= await User.findOne({email});

        if(!user){
            return res.status(404).json({
                message:"User Not Found"
            });
        }

        const otp=otpGenerator.generate(6,{
            upperCaseAlphabets:false,
            lowerCaseAlphabets:false,
            specialChars:false,
        });

        user.otp = otp;
        user.otpExpiry = Date.now() + 10 * 60 * 1000;
        await user.save();

        await transporeter.sendMail({
            from:process.env.EMAIL_USER,
            to:email,
            subject:"Your OTP Code",
            text:`Your OTP is ${otp}\n\nThis OTP will expire in 10 minutes.`,
        });

        res.status(200).json({
            message:"OTP Send Successfully"
        });

    }catch(err){
        console.log("OTP erroe " ,err);
        res.status(500).json({
            message:err.message
        });
    }

};

verifyOtp =async (req,res) => {
    try{
        const{otp,email} =  req.body;
        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                message:"User Not Found"
            });
        }

        if(user.otp!==otp || user.otpExpiry < Date.now()){
            return res.status(404).json({
                message:"Invalid or Expiry OTP"
            });
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpiry = null;

        await user.save();

        res.status(200).json({
            message:"User verified Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }

};

createTask = async(req,res) => {
    try{
        const userId = req.user.id;

        const user = await User.findById(userId);

        if(!user){
            return res.status(404).json({
                message:"User Not Found"
            });
        }
        if(!user.isVerified){
           return res.status(403).json({
                message:"Plaese Verify Your Account Befor creating account"
            });
        }

        const {title,description,status} = req.body;

        const task = await Task.create({
            user:userId,
            title:title,
            description:description,
            status:status,
        });

        res.status(201).json({
            message:"Task Created Successfully",
            date:task
        });

    }catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }

};



module.exports={registerUser,loginUser,deleteUser,getProfile,sendOtp,verifyOtp,createTask};