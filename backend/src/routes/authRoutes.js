const { Router } = require('express');
const {
	register,
	login,
	changePassword,
	changeEmail,
	deleteAccount,
} = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = Router();

router.post('/register', register);
router.post('/login', login);

router.use(authMiddleware); // Protect routes below this line

router.post('/change-password', changePassword);
router.post('/change-email', changeEmail);
router.delete('/delete-account', deleteAccount);

module.exports = router;
