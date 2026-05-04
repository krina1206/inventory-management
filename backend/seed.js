const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Item = require('./models/Item');
const fs = require('fs');
const path = require('path');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const importData = async () => {
    try {
        await Item.deleteMany();
        
        const dataPath = path.join(__dirname, '..', 'items.json');
        const items = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
        
        await Item.insertMany(items);
        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
