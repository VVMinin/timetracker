const Project = require('../models/Project');

const getProjects = async (req, res) => {
	try {
		const projects = await Project.find({ user: req.userData.userId });
		res.status(200).json(projects);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const createProject = async (req, res) => {
	try {
		const { name, description } = req.body;
		const newProject = new Project({
			name,
			description,
			user: req.userData.userId,
		});
		await newProject.save();
		res.status(201).json(newProject);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const getProjectById = async (req, res) => {
	try {
		const project = await Project.findById(req.params.id);
		if (!project) {
			return res.status(404).json({ message: 'Project not found' });
		}
		if (project.user.toString() !== req.userData.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}
		res.status(200).json(project);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const updateProject = async (req, res) => {
	try {
		const { name, description } = req.body;
		const project = await Project.findById(req.params.id);

		if (!project) {
			return res.status(404).json({ message: 'Project not found' });
		}
		if (project.user.toString() !== req.userData.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		project.name = name;
		project.description = description;
		await project.save();

		res.status(200).json(project);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const deleteProject = async (req, res) => {
	try {
		const project = await Project.findById(req.params.id);

		if (!project) {
			return res.status(404).json({ message: 'Project not found' });
		}
		if (project.user.toString() !== req.userData.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		await project.deleteOne();

		res.status(200).json({ message: 'Project deleted' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

module.exports = {
	getProjects,
	createProject,
	getProjectById,
	updateProject,
	deleteProject,
};
