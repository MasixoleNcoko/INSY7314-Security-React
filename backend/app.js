// Calling in express to be used throughout the application
const express = require('express');
require('dotenv').config();
const {connectToMongo} = require('./Services/dbService.js');
const {securityMiddlewares} = require('./Middleware/securityMiddleware.js');

// call in router
const testRoutes = require('./routes/testRoutes.js')
const bookRoutes = require('./routes/bookRoutes.js')

// Setting up express using default parameters
const app = express();

// calling in express.json middleware, so app can handle json
app.use(express.json());

securityMiddlewares(app);

// Log every request
app.use((req, res, next) => {
    // print out to the console (terminal) what type of method was used to what endpoint that request was made
    console.log(`${req.method} ${req.url}`)
    // Prepare to handle next incoming request
    next();
})

// first we version our api (v1) so that breaking changes can live on new version
// then we specify area that we want routes to live in (in this case /test)
// finally we point app to area our routes live
app.use('/v1/test', testRoutes);
app.use('/v1/books', bookRoutes);

const port = process.env.API_PORT || 3000

// call method from dbService file to connect to Mongo database
connectToMongo();

// tell the API to start listening on a port we provide (which will eventually move to a .env file)
app.listen(port, () => {
    console.log(`The API is now listening on port ${port}.`)
});