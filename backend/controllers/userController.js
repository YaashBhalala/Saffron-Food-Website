import userModel from "../models/userModel.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"
import transporter from "../config/nodemailer.js"


// login user
const loginUser = async(req,res) => {
    const {email,password} = req.body;
    if(!email || !password){
        res.json({success:false,message:'email and password are required'})
    }
    try {
        const user = await userModel.findOne({email})

        if (!user) {
            return res.json({success:false,message:"User Doesn't Exist"})
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if (!isMatch) {
            return res.json({success:false,message:"Invalid Password"})
        }

        const token =createToken(user._id);
        res.cookie('token',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:process.env.NODE_ENV==='production'?
            'none':'strict',
            maxAge:7 * 24* 60 * 60 * 1000
           })

           if(token){

           
              res.json({success:true,token,"name":user.name,"id": user._id,"email":email})
            
           }
          // return res.json({success:true,message:"True"});
       
        

    } catch (error) {
        
        res.json({success:false,message:"Error"})  
    }
}

const createToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn: '7d'})
};
// register user
const registerUser = async (req,res) => {
    const {name,password,email} = req.body;
    if(!name || !email || !password){
        return res.json({success:false, message:'Missing Details'})
    }
    try {
        // checking user have account or not?
        const exists = await userModel.findOne({email});
        if (exists) {
            return res. json({success:false,message:"User Already Have Account"}) 
        }

        // check email & strong password
        if (!validator.isEmail(email)) {
            return res.json({success:false,message:"please Enter a Valid Email"})
        }

        if (password.length<6) {
            return res.json(({success:false,message:"Enter a Strong Password"}))
        }

        // hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new userModel({
            name:name,
            email:email,
            password:hashedPassword
        })
        
       const user = await newUser.save()
       const token = createToken(user._id)
       res.cookie('token',token,{
        httpOnly:true,
        secure:process.env.NODE_ENV==='production',
        sameSite:process.env.NODE_ENV==='production'?
        'none':'strict',
        maxAge:7 * 24* 60 * 60 * 1000
       })

       // sending welcome Email
       const mailOptions={
        from:process.env.SENDER_EMAIL,
        to:email,
        subject: 'Welcome To All Blue',
        text:`Welcome to All Blue Mr.${name}. It is our pleasure to serve you.We hope you have a delightful dining experience.You Account has been created with email id:${email}`
       }
       await transporter.sendMail(mailOptions);
       console.log("Email sent")
       res.json({success:true,token,message:"Email send","name":name});
    } catch (error) {        
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}
// all user list
const listUser = async (req,res) =>{
    try {
        const users = await userModel.find({});
        res.json({success:true,data:users})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
    }
    const listone = async (req, res) => {
        try {
            const users = await userModel.find({ _id: req.body.userid });
    
            if (users.length === 0) {
                return res.json({ success: false, message: "User not found" });
            }
    
            res.json({ success: true, address: users[0].address });
    
            console.log(users);
        } catch (error) {
            console.log(error);
            res.json({ success: false, message: "Error fetching user" });
        }
    };
    
// remove User item from database

const removeUser = async (req,res) => {
    try {
        const user = await userModel.findByIdAndDelete(req.body.id);
         res.json({success:true,message:"user Removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
    }
    const updateaddress = async(req,res)=>{
        try {
            await userModel.findByIdAndUpdate(req.body.userid,{address:req.body.address});
            console.log(req.body.userid)
            
            res.json({success:true,message:"Address Update"})
        } catch (error) {
            console.log(error);
            res.json({success:false,message:"error"})
        }
    }

    const logOut =async(req,res)=>{
        try{
            res.clearCookie('token',{
                httpOnly :true,
                secure:process.env.NODE_ENV === 'production',
                sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            })
            return res.json({success:true, message:"Logged Out"})
        }catch(error){
            res.json({success:false,message:"error"});
        }
    }

    //send otp for verify the user's email
    const sendVerifyOtp = async(req,res)=>{
        const {userid,otp} = req.body;
        
        try {
            
            const user = await userModel.findById(userid)
            if(user.isAccountVerified){
                return res.json({success:false,message:'Account Already verified'})
            }
            
         const otp = String(Math.floor(100000 + Math.random() * 900000));

         user.verifyOtp = otp;
         user. verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000

         await user.save();

         const mailOption ={
            from:process.env.SENDER_EMAIL,
            to:user.email,
            subject:'Account Verification OTP',
            text:`Your OTP is ${otp}. Verify Your Account Using This OTP.` 
        }
        await transporter.sendMail(mailOption);
        console.log("Email Sent")

       res.json({success:true,message:'OTP sent'})
        return otp;

        } catch (error) {
            res.json({success:false,message:'error'});
        }
    }
    const forgotpass_sendotp = async (req, res) => {
        const { email } = req.body;
        console.log(email)       
        try {
            const user = await userModel.findOne({ email: email });
            if (user) {
                const otp = String(Math.floor(100000 + Math.random() * 900000));
    
                user.verifyOtp = otp;
                user.verifyOtpExpireAt = Date.now() + 24 * 60 * 60 * 1000;
    
                await user.save();
    
                const mailOption = {
                    from: process.env.SENDER_EMAIL,
                    to: user.email,
                    subject: 'Account Verification OTP',
                    html: `
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Reset Your Password</title>
                        <style>
                            body {
                                font-family: 'Arial', sans-serif;
                                background-color: #e6f7ff;
                                margin: 0;
                                padding: 20px;
                            }
                            .container {
                                max-width: 600px;
                                background: #ffffff;
                                padding: 30px;
                                border-radius: 10px;
                                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                                text-align: center;
                                border-top: 5px solid #0a9797;
                            }
                            .logo {
                                max-width: 200px;
                                margin-bottom: 20px;
                            }
                            h2 {
                                color: #0a9797;
                                font-size: 24px;
                                margin-bottom: 10px;
                            }
                            p {
                                color: #555;
                                font-size: 16px;
                                line-height: 1.5;
                                margin-bottom: 15px;
                            }
                            .code-box {
                                display: inline-block;
                                background-color: #0a9797;
                                color: #ffffff;
                                padding: 15px 30px;
                                border-radius: 5px;
                                font-size: 20px;
                                font-weight: bold;
                                letter-spacing: 2px;
                            }
                            .footer {
                                margin-top: 20px;
                                font-size: 12px;
                                color: #777;
                            }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <img src="https://res.cloudinary.com/dfmrtjwb9/image/upload/v1741947537/tsr0k6smlydkftncwkte.png" alt="All Blue Logo" class="logo">
                            <h2>Reset Your Password</h2>
                            <p>Here’s your verification code. Use this code to reset your password.</p>
                            <div class="code-box">${otp}</div>
                            <p>If you didn’t request this, you can safely ignore this email.</p>
                            <p class="footer">&copy; 2025 All Blue. All rights reserved.</p>
                        </div>
                    </body>
                    </html>
                    `,
                };
    
                await transporter.sendMail(mailOption);
    
                res.json({ success: true, message: 'OTP sent' });
    
            } else {
                res.json({ success: false, message: "Email is incorrect" });
            }
    
        } catch (error) {
            res.json({ success: false, message: error.message });
        }
    };
    

    const emailverifyotp = async(req,res)=>{
        const {email,otp} = req.body;
        try {
            
            const user = await userModel.findOne({email:email,verifyOtp:otp})
            if(user){
                if(user.email === email && user.verifyOtp === otp){

                    res.json({success: true,message:"OTP verified"})
                }
                else{

                    res.json({success: false,message:"OTP is Incorrect"})
                }
            
            }
            else{

                res.json({success :false, message: "Email is incorrect"})
            }

         
        } catch (error) {
            
            res.json({success:false,message:error});
        }
    }
    const changepass = async(req,res)=>{
        const {email,password} = req.body;
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
        try {
            
            const user = await userModel.findOne({email:email})
            if(user){
                user.password = hashedPassword
                await user.save();
                res.json({success:true,message:"Password Updated"})
            }
            else{

                res.json({success:false,message:"Failed to Update Password"})
            }

         
        } catch (error) {
            
            res.json({success:false,message:error});
        }
    }

    const verifyEmail= async(req,res)=>{
        const{userid,otp} = req.body;
        if(!userid || !otp){
            res.json({success:false,message:'error'})
        }
        try {
            const user = await userModel.findById(userid);
            if(!user){
              return  res.json({success:false,message:'user not found'})
            }
            if(user.verifyOtp === '' || user.verifyOtp !== otp){
                return res.json({success:false,message:'Invalid OTP'})
            }
            if(user.verifyOtpExpireAt < Date.now()){
                return res.json({success:false,message:'OTP Expired'})
            }
            user.isAccountVerified = true;
            user.verifyOtp = '';
            user.verifyOtpExpireAt = 0;
            
            await user.save();
           return res.json({success:true,message:'Email Verified'})
        } catch (error) {
            return res.json({success:false,message:'Error'})
        }
    }
    
export {loginUser,registerUser,listUser,removeUser,updateaddress,listone,logOut,sendVerifyOtp,verifyEmail,forgotpass_sendotp,emailverifyotp,changepass}