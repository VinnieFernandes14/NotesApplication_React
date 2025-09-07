const express=require('express');
const cors=require('cors');
// const mysql = require('mysql2');
const app = express( );
const port=5000;

app.use(cors());
app.use(express.json());

const notes = [ ];

// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: '',
//   database: ''
// });

app.get('/notes', (req, res) => {
 res.json(notes);
});

app.post('/notes', (req, res) => {
const newNote = req.body;
notes.push(newNote); 
res.status(201).json(newNote); 
});

app.listen(port, () => {
 console.log(`Server is running`);
});