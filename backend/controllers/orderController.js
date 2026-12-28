import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// placing order from client
const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address,payment } = req.body;

        // Basic validation
        if (!userId || !items || !amount || !address || !payment) {
            return res.status(400).json({ success: false, message: "All fields are required." });
        }

        // Create new order
        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
            payment
        });
        
        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        return res.status(201).json({ success: true, message: "Order placed successfully." });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "An error occurred while placing the order." });
    }
};

//user orders for Client-side 
const userorders = async (req,res) =>{
 try {
    const orders = await orderModel.find({userId:req.body.userId});
    res.json({success:true,data:orders}) 
} catch (error) {
    console.log(error);
    res.json({success:false,message:"Error"})
 }   
}


// get all order for admin
const listOrders = async(req,res) =>{
    try {
        const orders = await orderModel.find({});
        res.json({success:true,data:orders}) 
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
    }
}


const updateStatus = async(req,res)=>{
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status});
        res.json({success:true,message:"status updated"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
    }
} 
const cancel_order = async(req,res)=>{
    try {
        await orderModel.findByIdAndUpdate(req.body.order,{status:"Cancelled"});
        res.json({success:true,message:"Order Cancelled"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
    }
}
const update_rating = async(req,res)=>{
    try {
        await orderModel.findByIdAndUpdate(req.body.order,{rating: req.body.Rating, review: req.body.Review},{new :true});
        
        res.json({success:true,message:"Rating Added"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
    }
}

const removerating = async (req, res) => {
    try {
        const updatedOrder = await orderModel.findByIdAndUpdate(
            req.body.order,
            { rating: null, review: null }, // Set rating and review to null
            { new: true } // Return the updated document
        );

        if (!updatedOrder) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        res.json({ success: true, message: "Review removed" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error removing review" });
    }
};
    
export { placeOrder,userorders,listOrders,updateStatus,cancel_order,update_rating,removerating};

