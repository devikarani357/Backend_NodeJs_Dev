const express = require("express");

const dotEnv = require("dotenv");
const monngoose = require("mongoose");
const path = require('path');

const vendorRoutes = require('./routes/vendorRoutes');

const bodyParser = require('body-parser');
const firmroutes = require('./routes/firmRoutes');

const productRoutes = require('./routes/productRoutes');


const app = express();

const PORT = 4000;

dotEnv.config();

monngoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Mongoose connected successfully"))
    .catch((error) => console.log(error))

app.use(bodyParser.json());

app.use('/vendor', vendorRoutes);
app.use('/firm', firmroutes);
app.use('/product', productRoutes);
app.use('/uploads', express.static('uploads'));

app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`);

})

//creating the route
app.use('/home', (req, res) => {
    res.send("<h1>Hi I am Dev</h1>");

})