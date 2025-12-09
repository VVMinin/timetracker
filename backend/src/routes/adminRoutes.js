const { Router } = require('express');
const {
	getAllUsers,
	deleteUser,
	updateUserEmailByAdmin,
	updateUserPasswordByAdmin,
	getUserProjectsByAdmin,
} = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = Router();

// All admin routes will be protected by authMiddleware and adminMiddleware
router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/email', updateUserEmailByAdmin);
router.put('/users/:id/password', updateUserPasswordByAdmin);
router.get('/users/:id/projects', getUserProjectsByAdmin);

module.exports = router;
