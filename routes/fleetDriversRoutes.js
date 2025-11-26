const express = require('express');
const router = express.Router();
const fleetDriversController = require('../controllers/fleetDriversController');

router.post('/add-drivers', fleetDriversController.addDriver);
router.get('/delete-driver/:driverId', fleetDriversController.deleteDriver);

module.exports = router;
