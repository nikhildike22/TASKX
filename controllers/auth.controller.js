
const User = require("../models/auth.model");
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
        process.env.JWt_SECRET,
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
        process.env.JWt_SECRET,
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




module.exports={registerUser,loginUser,deleteUser,getProfile};