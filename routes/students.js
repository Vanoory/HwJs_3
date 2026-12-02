const {Router} = require('express');
const path = require('path');
const fs = require('fs');

const router = Router();

router.get('/', (req, res) => {
    const students = fs.readFileSync(path.join(__dirname, '..', 'students.txt'), 'utf8').split(/\r?\n/).filter(Boolean);
    res.render('students', {
        students
    });
});

module.exports = router;
