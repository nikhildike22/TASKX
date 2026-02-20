
const User = require("../models/auth.model");

registerUser= async(req,res)=>{
   try{
   const {fullName,email,password} =  req.body;
       const newUser = new User({
             fullName:fullName,
             email:email,
             password:password,
       })
        await newUser.save()

        console.log(newUser);
    return res.status(200).json({
        message:"User Register Successfully"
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
     if(user.password === password){
        return res.status(200).json({
            message:"login Successfullly Done!!"
        })
     }
   }catch(err){
    console.log(err);
       return res.status(400).json({
        message:"Error is Occcur"
       })
   }
}

module.exports={registerUser,loginUser};