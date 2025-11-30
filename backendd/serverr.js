/* eslint-env node */
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB URI
const uri = "mongodb+srv://saddalajayasree7_db_user:IJ8XPDf17CmONorM@cluster0.4zeqdjg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

let db;

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    db = client.db('loanmanagement'); 
    console.log(' Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}
connectDB();

// Signup route
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const usersCollection = db.collection('users');
    const result = await usersCollection.insertOne({ name, email, password, role });
    res.status(201).json({ message: 'User created', userId: result.insertedId });
  } catch (err) {
    res.status(400).json({ error: 'Signup failed', details: err });
  }
});

// Signin route
app.post('/api/auth/signin', async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const usersCollection = db.collection('users');
    const user = await usersCollection.findOne({ email, password, role });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    res.status(200).json({ message: 'Login successful', user });
  } catch (err) {
    res.status(500).json({ error: 'Signin failed', details: err });
  }
});

app.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
});