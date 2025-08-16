const express = require('express');
const { MongoClient } = require('mongodb');

const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors =require("cors");

dotenv.config();

const url = process.env.MONGO_URI;
const client = new MongoClient(url);
const dbname = 'passwordManager';
const app = express();
const port = 3000;

client.connect();
app.use(cors())
app.use(bodyParser.json())

// get all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbname);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

//save a password
app.post('/', async (req, res) => {
  const password=req.body;
  const db = client.db(dbname);
  const collection = db.collection('passwords');
  const insertResult = await collection.insertOne(password);
  res.send({success: true,result:insertResult})
  // res.json(insertResult);
});

// delete a password by id
app.delete('/', async (req, res) => {
  const password=req.body;
  const db = client.db(dbname);
  const collection = db.collection('passwords');
  const insertResult = await collection.deleteOne(password);
  res.send({success: true,result:insertResult})
  // res.json(insertResult);
});

app.listen(port, () => {
  console.log(`Example app listening on http://127.0.0.1:${port}`);
});
