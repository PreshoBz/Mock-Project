const express = require('express');
const app = express();

// Serve the static files (HTML, CSS, JS) from the 'frontend' folder
app.use(express.static('frontend'));
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/sessions', require('./routes/sessionRoutes'));
app.use('/api/enroll', require('./routes/enrollmentRoutes'));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));