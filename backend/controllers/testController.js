// We declare a new asyncronous method called 'healthcheck' that returns 200 OK when called
const healthCheck = async (requestAnimationFrame, res) => {
    console.log("Everything is Good ;)")
    // res,status() expects a http response code. In this case we use 200, which mean OK
    // .json then expects data that we will pass back to the calling browser/application
    res.status(200).json({status: "OK"})
};

const greeter = async (req, res) => {
    // we are going to get input from rsponse body
    const userName = req.userName
    // Check if null
    if (!userName){
        console.log("Please enter something that makes sense");
        // return error if user did not enter anything into request body
        res.status(418).json({error: "Wrong input"});
    }
    // if its all good, greet user
    res.status(200).json({greeting: `Hello, ${userName}!`});
}

// By exporting out methods, we make them accessible in any other file that we call this file in
// think public, from c#/java
module.exports = {
    healthCheck,
    greeter
}