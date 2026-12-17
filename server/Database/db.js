import mongoose from "mongoose";
import mongoode from "mongoose";
const connectDB = async()=>{
    try{
        if(!process.env.MONGODB_URI){
            throw new Error('MongoDB connection Faild');
        }
        const connection = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                serverSelectionTimeoutMS:10000,
            }
        )
        console.log("MongoDB Connected")
    }
    catch(error){
        console.log('MongoDB connection faild due to:',error.message);
        process.exit(1)
    }
}
export default connectDB