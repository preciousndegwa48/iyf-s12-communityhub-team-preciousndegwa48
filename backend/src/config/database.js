const mongoose = require('mongoose');

const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        console.log('No MONGODB_URI - running without DB');
        return;
    }
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } catch (err) {
        console.log('MongoDB connection failed:', err.message);
    }
};

module.exports =connectDB;