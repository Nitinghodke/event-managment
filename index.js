
const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');

app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        message: 'Server is running successfully'
    });
});

// User routes
app.use('/', userRoutes);

// Event routes
app.use('/events', eventRoutes);

// Registration routes
app.use('/', registrationRoutes);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
