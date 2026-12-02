const {Router} = require('express');
const path = require('path');
const fs = require('fs');

const router = Router();

router.get('/', (req, res) => {
    res.render('studentsAdd');
});

router.post('/', (req, res) => {
    const firstName = (req.body.firstName || '').trim();
    const lastName = (req.body.lastName || '').trim();
    const group = (req.body.group || '').trim();
    const students = fs.readFileSync(path.join(__dirname, '..', 'students.txt'), 'utf8').split(/\r?\n/).filter(Boolean);
    const newStudent = [firstName, lastName, group].join(' ').trim();
    let isAdded = false;

    if (firstName && lastName && group) {
        students.push(newStudent);
        fs.writeFileSync(path.join(__dirname, '..', 'students.txt'), students.join('\n'));
        isAdded = true;
    }

    res.render('students', {
        students,
        isAdded
    });
});

module.exports = router;
