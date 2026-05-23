const r = require('express').Router();
const c = require('../controllers/profileController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
r.use(auth);
r.get('/', c.get);
r.put('/', c.update);
r.post('/photo', upload.single('photo'), c.uploadPhoto);
module.exports = r;
