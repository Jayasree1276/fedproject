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
    console.log('Connected to MongoDB');

    // 🔥 VERY IMPORTANT: Create email unique index
    const usersCollection = db.collection('users');

    await usersCollection.createIndex(
      { email: 1 },
      { unique: true }
    );

    console.log("Unique index on 'email' ensured.");

  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}
connectDB();

/* ==========================
   SIGNUP ROUTE
========================== */

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const usersCollection = db.collection('users');

    // Insert user → MongoDB will block duplicates
    const result = await usersCollection.insertOne({
      name,
      email,
      password,
      role
    });

    res.status(201).json({
      message: 'User created successfully',
      userId: result.insertedId
    });

  } catch (err) {
    console.error("Signup Error:", err);

    // Handle duplicate email error from MongoDB
    if (err.code === 11000) {
      return res.status(400).json({ error: "Email already registered" });
    }

    res.status(500).json({ error: "Signup failed" });
  }
});

/* ==========================
   SIGNIN ROUTE
========================== */

app.post('/api/auth/signin', async (req, res) => {
  const { email, password, role } = req.body;

  try {
    const usersCollection = db.collection('users');

    const user = await usersCollection.findOne({ email, password, role });

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user
    });

  } catch (err) {
    console.error("Signin Error:", err);
    res.status(500).json({ error: 'Signin failed' });
  }
});

/* ==========================
   START SERVER
========================== */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
