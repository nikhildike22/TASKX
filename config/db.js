
const mongoose = require('mongoose');

const connectDb = async() => {
        try {
             await mongoose.connect(process.env.MONGO_URL);
             console.log(mongoose.connection.host)
             console.log("Connection MongoDB");
        } catch (error) {
            console.log("error is MongoDb is not connected" + error)
        }
}

module.exports=connectDb;