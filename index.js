require ('dotenv').config();

const express = require('express');
const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
    res.send('Hello, World!');
});


app.get('/login', (req,res) => {
    res.send('<h1>This is the login page</h1>');
});


app.get('/linkedin', (req,res) => {
    res.send('<h1>This is the LinkedIn page : <a href="https://www.linkedin.com/in/kshitijsaxena12/" target="_blank">LinkedIn Profile</a></h1>');
});


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});