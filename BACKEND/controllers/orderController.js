
import orderModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"
//placing orders using cod method

const placedOrder=async(req,res)=>{

       try{
         const {userId,items,amount,address}=req.body

         const orderData={
             userId,items,address,amount,paymentMethod:"COD",
             payment:false,
             date:Date.now(),
            
         }
         const newOrder=new orderModel(orderData)
         await newOrder.save()
         await userModel.findByIdAndUpdate(userId,{cardData:{}})

         res.json({success:true,message:"Order Placed Successfully"})


       }catch(error){

           console.log(error.message)
           res.json({success:false,message:error.message})

       }
          
}

//placing order using stripe method

const placedOrderStripe=async(req,res)=>{
     
      
}



//placing order using razorpay method
const placedOrderRazorpay=async(req,res)=>{
     
      
}


const allOrders=async(req,res)=>{
     
       try{
          const orders=await orderModel.find({})
          res.json({success:true,orders})
       }catch(error){
          console.log(error.message)
          res.json({success:false,message:error.message})
       }
}

//user order data for frontend

const userOrders=async(req,res)=>{

      try{
          const {userId}=req.body
          const orderes=await orderModel.find({userId})
          res.json({success:true,orderes})

      }catch(error){

          console.log(error.message)
          res.json({success:false,message:error.message})

      }
        
}

// update order status from admin panel

const updateStatus=async(req,res)=>{

      try{
          const {orderId,status}=req.body
          await orderModel.findByIdAndUpdate(orderId,{status})
          res.json({success:true,message:"Order Status Updated"})
      }catch(error){
           console.log(error.message)
           res.json({success:false,message:error.message})
      }
         
}

export {placedOrder,
        placedOrderStripe,
        placedOrderRazorpay,
        allOrders,
        userOrders,
        updateStatus
      }