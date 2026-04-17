
require('dotenv').config();
const express = require('express');
const app = express();
const confessionRoutes = require('./routes/confessionRoutes');

app.use(express.json());

// Routes are delegated immediately to keep this layer thin
app.use('/api/v1', confessionRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
  console.log(`Server running on ${PORT}`);
});
