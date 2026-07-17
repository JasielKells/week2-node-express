require("dotenv").config();
const express = require('express');
const path = require('path');

const app = express();
const port = process.env.port || 3000;

// JSON parsing middleware
app.use(express.json());

app.get('/', (req, res) => {
    res.send('My Week 2 API!');
});

app.post('/user', (req, res) => {
    const { name, email} = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Missing Data"});
    }
    res.json({message: `Hello, ${name}`});
});

app.get('user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id);
    res.send(`User [id] profile: ${id}`);
});

app.listen(port, () => {
    console.log(`API is live on ${port}`)
});