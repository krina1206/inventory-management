const mongoose = require('mongoose');
const uri = "mongodb://krina:krina1234@ac-apgjoo1-shard-00-00.uv0to2c.mongodb.net:27017/inventory_db?ssl=true&authSource=admin&retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => { console.log("Connected directly!"); process.exit(0); })
  .catch(err => { console.error("Error:", err.message); process.exit(1); });
