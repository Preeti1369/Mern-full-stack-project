
const mongoose = require('mongoose');

function dbConnect(){
    mongoose.connect('mongodb://localhost:27017/BCAQuickBite')
.then(function(){
    console.log("MongoDB database is connected successfully")
})   //success
.catch(function(){
    console.log("Error while connecting with MongoDB database")
})   //error
}


module.exports=dbConnect;


// const userSchema = mongoose.Schema({
//     fullname: String,
//     email: String,
//     password: String
// })

// const CUSTOMER = mongoose.model("customer", userSchema)

// const foodSchema=mongoose.Schema({
//     name:String,
    
// })


// // CUSTOMER.insertOne({fullname: "John Doe", email: "john.doe@example.com", password: "securePassword"})
// // .then(function(results){
// //     console.log("Query is executed successfully", results)
// // })
// // .catch(function(error){
// //     console.log("Error while executing query:", error)
// // })

// //nst CUSTOMER = mongoose.model("customer", userSchema)
// module.exports = CUSTOMER