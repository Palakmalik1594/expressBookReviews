const express = require('express');
const app = express();
app.use(express.json());

// Import routers
const public_users = require('./router/public_users.js').public_users;
const regd_users = require('./router/auth_users.js').authenticated;

// Connect routers
app.use('/', public_users);          // Public routes
app.use('/customer', regd_users);   // Registered routes

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
