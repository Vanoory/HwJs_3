const {Router} = require('express');
const path = require('path');
const fs = require('fs');

const router = Router();

router.get('/', (req, res) => {
    const groups = fs.readFileSync(path.join(__dirname, '..', 'groups.txt'), 'utf8').split(/\r?\n/).filter(Boolean);
    res.render('groups', {
        groups
    });
});

router.post('/', (req, res) => {
    const groups = fs.readFileSync(path.join(__dirname, '..', 'groups.txt'), 'utf8').split(/\r?\n/).filter(Boolean);
    const newGroup = (req.body.group || '').trim();
    let isAdded = false;
    let isExists = false;

    if (newGroup) {
        if (groups.includes(newGroup)) {
            isExists = true;
        } else {
            groups.push(newGroup);
            fs.writeFileSync(path.join(__dirname, '..', 'groups.txt'), groups.join('\n'));
            isAdded = true;
        }
    }

    res.render('groups', {
        groups,
        isAdded,
        isExists
    });
});

module.exports = router;
