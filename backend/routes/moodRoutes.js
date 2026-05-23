const r = require('express').Router();
const c = require('../controllers/moodController');
const auth = require('../middleware/auth');
r.use(auth);
r.get('/', c.list);
r.post('/', c.add);
module.exports = r;
