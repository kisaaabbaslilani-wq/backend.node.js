require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

// here are the routes
const authRoutes = require('./routes/authroutes'); 
const fleetRoutes = require('./routes/fleetRoutes');
const fleetDriversRoutes = require ('./routes/fleetDriversRoutes');
const imageRoutes = require('./routes/imageRoutes');

// how we use these routes
app.use('/user', authRoutes);
app.use('/drivers', fleetDriversRoutes);
app.use('/api/fleets', fleetRoutes);
app.use('/api', imageRoutes);


// this is the default route
app.get('/', (req, res) => {
  res.send('API is running!');
});

// Starting server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
