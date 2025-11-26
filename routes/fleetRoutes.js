const express = require('express');
const router = express.Router();
const { listFleets, storeFleet, listDrivers, assignDriver, neededDocuments } = require('../controllers/fleetController');

router.get('/list-fleets', listFleets);
router.post('/add-fleet', storeFleet);
router.get('/list-drivers', listDrivers);
router.post('/assign-driver/:fleetId', assignDriver);
router.get('/documents/needed', neededDocuments);

module.exports = router;
