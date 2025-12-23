import mongoose from 'mongoose'

const connectDb=async()=>{
    
   
    mongoose.connection.on('connected',()=>{
      console.log("database is created")
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/Ecommerce`)
}

export default connectDb