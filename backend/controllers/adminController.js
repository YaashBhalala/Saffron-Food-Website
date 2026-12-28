import adminModel from "../models/adminModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

// login admin
const loginAdmin = async(req,res) => {
    const {email,password} = req.body;
    try {
        const admin = await adminModel.findOne({email})

        if (!admin) {
            return res.json({success:false,message:"admin Doesn't Exist"})
        }

        const isMatch = await bcrypt.compare(password,admin.password);

        if (!isMatch) {
            return res.json({success:false,message:"Invalid Password"})
        }

        const token =createToken(admin._id);
        
        res.json({success:true,token,"name":admin.name,"id": admin._id})
       
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})  
    }
}

const createToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET)
}
// register user
const registerAdmin = async (req,res) => {
    const {name,password,email} = req.body;
    try {
        // checking admin have account or not?
        const exists = await adminModel.findOne({email});
        if (exists) {
            return res.json({success:false,message:"Admin Already Have Account"}) 
        }

        // check email & strong password
        if (!validator.isEmail(email)) {
            return res.json({success:false,message:"please Enter a Valid Email"})
        }

        if (password.length<6) {
            return res.json(({success:false,message:"Enter a Strong Password"}))
        }

        // hashing admin password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newAdmin = new adminModel({
            name:name,
            email:email,
            password:hashedPassword
        })
        
       const admin = await newAdmin.save()
       const token = createToken(admin._id)
       res.json({success:true,token});
    } catch (error) {        
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}
const listAdmins = async (req,res) =>{
    try {
        const admins = await adminModel.find({});
        res.json({success:true,data:admins})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
    }
    const listoneAdmin = async (req, res) => {
        try {
            const admins = await adminModel.find({ _id: req.body.adminid });
    
            if (admins.length === 0) {
                return res.json({ success: false, message: "Admin not found" });
            }
    
            res.json({ success: true, address: users[0].address });
    
            console.log(admins);
        } catch (error) {
            console.log(error);
            res.json({ success: false, message: "Error fetching admin" });
        }
    };
    // remove User item from database
    
    const removeAdmin = async (req,res) => {
        try {
            const admin = await adminModel.findByIdAndDelete(req.body.id);
             res.json({success:true,message:"admin Removed"})
        } catch (error) {
            console.log(error);
            res.json({success:false,message:"Error"})
        }
        }
export {loginAdmin,registerAdmin,listAdmins,listoneAdmin,removeAdmin}