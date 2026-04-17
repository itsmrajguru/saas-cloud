const express = require('express');
const cors = require('cors');
const fileRoutes = require('./routes/fileRoutes');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/', fileRoutes);

app.use((err, req, res, next) => {
    console.error('something went wrong:', err.stack);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

module.exports = app;
