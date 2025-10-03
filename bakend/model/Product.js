const mongoose = require('mongoose')

var schema=mongoose.Schema({
    ProductName:{ type: String, required: true },
    Description:{ type: String, required: true },
    Price:{ type: String, required: true },
    Image:{ type: String, required: true ,default:'' }
})

var productModel=mongoose.model("product",schema)
module.exports=productModel