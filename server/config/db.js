const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        mongoose.set('strictQuery', true);
        const con = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected ${con.connection.host}`);
    } catch (err) {
        console.error(err.message);
        // process.exit(1);
    }
};
    
module.exports = connectDB;