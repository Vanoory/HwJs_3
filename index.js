const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');

const homeRouter = require('./routes/home');
const aboutRouter = require('./routes/about');
const studentsRouter = require('./routes/students');
const studentsAddRouter = require('./routes/studentsAdd');
const groupsRouter = require('./routes/groups');

const port = 3415;
const app = express();

const hbs = exphbs.create({
    defaultLayout: "main",
    extname: 'hbs',
    layoutsDir: path.join(__dirname, 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'views', 'layouts', 'partials')
});

app.engine('hbs', hbs.engine);
app.set('view engine', 'hbs');
app.set('views', 'views');
app.use(express.urlencoded({ extended: true }));

app.use('/', homeRouter);
app.use('/about', aboutRouter);
app.use('/students', studentsRouter);
app.use('/groups', groupsRouter);
app.use('/students/add', studentsAddRouter);

app.use((req, res) => {
    res.status(404).send('Сторінку не знайдено');
});

app.listen(port, () => {
    console.log(`Порт: ${port}`);
});
