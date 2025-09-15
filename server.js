const express = require('express')
const app = express()
const port = 3000;
const db = require('./db');
const Person = require('./models/Person');
const Menu = require ('./models/menu');
// Initialize Express app and configure middleware
app.use(express.json());

// Middleware to parse JSON bodies
const bodyParser = require("body-parser")
app.use(bodyParser.json())

app.get('/', (req, res) => {
  res.send('Hello how can i help you sir')
})


//Importing router files
const personRoutes = require('./routes/personRoutes');
const menuRoutes = require('./routes/menuRoutes');

//Using routes
app.use('/person',personRoutes)
app.use('/menu',menuRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
})