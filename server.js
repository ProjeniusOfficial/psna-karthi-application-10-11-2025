// server/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); 

const Applicant = require('./applicantModel'); // Ensure this path is correct: uses the Mongoose schema

const app = express();
// Render automatically provides the PORT, so this line is correct
const PORT = process.env.PORT || 5000; 

// --- Middleware ---
app.use(cors({
    // ⚠️ IMPORTANT: For the final version, replace '*' with your Vercel frontend URL 
    // Example: origin: 'https://psna-form-frontend.vercel.app'
    origin: '*', // Currently allows all origins for ease of initial testing/deployment
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
}));
app.use(express.json()); // To parse JSON bodies from the frontend

// --- DATABASE CONNECTION ---
// Reads MONGODB_URI from Render's environment variables (or local .env)
const uri = process.env.MONGODB_URI;

mongoose.connect(uri)
    .then(() => console.log('✅ MongoDB Connected Successfully'))
    .catch(err => {
        console.error('❌ MongoDB Connection Error:', err.message);
        process.exit(1); 
    });


// --- API ROUTES ---

// Health Check Route
app.get('/', (req, res) => {
    res.send('PSNA Application Backend is Running and Connected!');
});

// Submission Route (The one your frontend calls: /api/submit)
app.post('/api/submit', async (req, res) => {
    try {
        const newApplicant = new Applicant(req.body);
        await newApplicant.save();

        // 201 Created status for successful resource creation
        res.status(201).json({ 
            message: 'Application saved successfully to database.',
            applicantId: newApplicant._id 
        });

    } catch (error) {
        console.error('Error saving application to DB:', error.message);
        // Send a detailed error response for debugging
        res.status(500).json({ 
            message: 'Failed to save application to database. Check server logs.',
            error: error.message 
        });
    }
});


// Start Server
app.listen(PORT, () => {
    // This logs the port assigned by Render (or 5000 locally)
    console.log(`Server is running on http://localhost:${PORT}`);
});