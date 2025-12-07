import express from 'express';
import mongoose from 'mongoose'
import {createClient} from 'redis';i



const client = await createClient();
  .on('error',(err)=>console.log('redis client error' , err));
  .connect();



function generateCacheKey(req)
{
const baseUrl = req.path.replace(/^\/+|\+$/g," ").replace(//g, "');
const baseUrl = req.path.replace(/^V+|V+$/g," ").replace(/V/g, ":");
const params = req.query;
const sortedParams = Object.keys(params);
. sort()
. map((key) =>`${key}=${params[key]} `)
.join('8');
return sortedParams ?`${baseUr1}:${sortedParams} ` :baseurl;
}

mongoose.connect('mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.9');
const app = express();

app.listen(4000 , ()=> console.log('Application is running '));

const productSchema = new mongoose.Schema({
name : String ,
description :String ,
price: Number ,
category:String,
specs:Object
});


const product = new mongoose.model("product" , productSchema);

app.get('/api/products' ,async(req,res) => {
const key = generateCacheKey(req)
const query = {};

const cachedProducts = await client.get(key);
if(req.query.category)
{
query.category= req.query.category
};

const products = await product.find(query);
if(products.length){
await client.set(key, JSON.stringify(products));
}
res.json(products)
});
