import mongoose from 'mongoose';


export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfuly');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        procceesss.exit(1);
    }
}