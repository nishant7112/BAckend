const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    const courses = ["Node.js", "MongoDB", "React", "Express"];
    res.render('index', { courses });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});