const { Router } = require('express');
const {
	startTimeEntry,
	stopTimeEntry,
	getTimeEntries,
	createManualTimeEntry,
} = require('../controllers/timeEntryController');
const authMiddleware = require('../middleware/authMiddleware');

const router = Router();

router.use(authMiddleware);

router.post('/start', startTimeEntry);
router.post('/stop', stopTimeEntry);
router.post('/manual', createManualTimeEntry); // New route for manual entry
router.get('/', getTimeEntries);

module.exports = router;
