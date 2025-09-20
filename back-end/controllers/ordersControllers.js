import { response } from 'express';
import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js'

// placing order using cod methode

const placeOrder = async (req, res) => {

    try {
        const {userId, items, amount, address} = req.body;
        
        // Validate required fields
        if (!userId) {
            return res.json({success:false, message:'User ID is required'});
        }
        if (!items || items.length === 0) {
            return res.json({success:false, message:'Items are required'});
        }
        if (!amount) {
            return res.json({success:false, message:'Amount is required'});
        }
        if (!address) {
            return res.json({success:false, message:'Address is required'});
        }
        
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod:'COD',
            payment:false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success:true, message:'Order placed successfully'})

    } catch (error) {
        console.log(error)
        res.json({success:false, message:error.message})
        
    }

}

// placing order using stripe methode

const placeOrderStripe = async(req,res) => {

}

// placing order using razopey methode

const placeOrderRazorpay = async(req,res) => {
    
}

// All Orders data for admin panel

const allOrders = async(req,res) => {
     try {

        const orders = await orderModel.find({})
        res.json({success:true, orders})
        
     } catch (error) {
        console.log(error)
        res.json({success:false, message:error.message})

     }
    
}

// User order data for frontend

const userOrders = async(req,res) => {
    try {
        // Get userId from the authenticated user (from authUser middleware)
        const userId = req.body.userId || req.user?.id;
        
        if (!userId) {
            return res.json({success:false, message:'User ID required'});
        }
        
        const orders = await orderModel.find({userId})
        // Return Orders with capital O to match frontend expectation
        res.json({success:true, Orders:orders})
        
    } catch (error) {
        console.log(error)
        res.json({success:false, message:error.message})
    }
    
}

// update order status from admin panel

const updateStatus = async(req,res) => {

    try {
        
        const { orderId, status } = req.body
        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success:true, message:'status Updated'})

    } catch (error) {
        console.log(error)
        res.json({success:false, message:error.message})
    }
    
}

export {placeOrder,placeOrderRazorpay,placeOrderStripe,allOrders,updateStatus,userOrders}