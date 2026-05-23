const r = require('express').Router();
const c = require('../controllers/reportController');
const auth = require('../middleware/auth');
r.use(auth);
r.get('/weekly', c.weekly);
r.get('/monthly', c.monthly);
r.get('/dashboard', c.dashboard);
module.exports = r;
