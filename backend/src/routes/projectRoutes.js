const { Router } = require('express');
const {
	getProjects,
	createProject,
	getProjectById,
	updateProject,
	deleteProject,
} = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');

const router = Router();

router.use(authMiddleware);

router.route('/').get(getProjects).post(createProject);
router
	.route('/:id')
	.get(getProjectById)
	.put(updateProject)
	.delete(deleteProject);

module.exports = router;
