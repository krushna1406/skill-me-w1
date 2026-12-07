const express = require('express');
const app = express();
const path = require('path');
require('dotenv').config()

const messageRoutes = require('./routes/messageRoutes');

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));

app.use('/api', messageRoutes);

app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}  `)
});