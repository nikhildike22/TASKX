
const mongoose = require('mongoose');

const connectDb = async() => {
        try {
             await mongoose.connect(process.env.MONGO_URL);
             console.log(mongoose.connection.host)
             console.log("Connection MongoDB");
        } catch (error) {
            console.log("error is MongoDn is not connectes" + error)
        }
}

module.exports=connectDb;