const r = require('express').Router();
const c = require('../controllers/waterController');
const auth = require('../middleware/auth');
r.use(auth);
r.get('/', c.list);
r.post('/', c.add);
r.delete('/:id', c.remove);
module.exports = r;
