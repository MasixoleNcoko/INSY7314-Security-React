const mongoose = require('mongoose');

require('dotenv').config()
// unlink i controller, re and res is not needed as they're
const connectToMongo = async () => {
    try{
        // creating new connection to mongodb
        await mongoose.connect(process.env.CONN_STRING, {
            // these options are required because we are using mongo atlas
            useNewUrlParser : true,
            useUnifiedTopology: true
        });
        console.log('Connected to database successfully.')
    }
    catch(err){
        // log error message
        console.error("Unable to connect to mongo database")
        process.exit(1);

    }
}

module.exports = {connectToMongo}
