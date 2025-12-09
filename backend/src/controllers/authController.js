const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Project = require('../models/Project');
const TimeEntry = require('../models/TimeEntry');

const register = async (req, res) => {
	try {
		const { email, password } = req.body;

		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res.status(400).json({ message: 'User already exists' });
		}

		let role = 'user';
		// For demonstration purposes: create admin user with specific credentials
		if (email === 'admin' && password === 'admin') {
			role = 'admin';
		}

		const hashedPassword = await bcrypt.hash(password, 12);
		const newUser = new User({ email, password: hashedPassword, role });
		await newUser.save();

		res.status(201).json({ message: 'User created successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ email });
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		const isPasswordCorrect = await bcrypt.compare(password, user.password);
		if (!isPasswordCorrect) {
			return res.status(400).json({ message: 'Invalid credentials' });
		}

		const token = jwt.sign({ userId: user.id, role: user.role }, 'jwt-secret-key', {
			expiresIn: '1h',
		});

		res.status(200).json({ token, userId: user.id, role: user.role });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const changePassword = async (req, res) => {
	try {
		const { currentPassword, newPassword } = req.body;
		const userId = req.userData.userId;

		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		const isPasswordCorrect = await bcrypt.compare(currentPassword, user.password);
		if (!isPasswordCorrect) {
			return res.status(400).json({ message: 'Invalid current password' });
		}

		user.password = await bcrypt.hash(newPassword, 12);
		await user.save();

		res.status(200).json({ message: 'Password changed successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const changeEmail = async (req, res) => {
	try {
		const { newEmail, password } = req.body;
		const userId = req.userData.userId;

		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		const isPasswordCorrect = await bcrypt.compare(password, user.password);
		if (!isPasswordCorrect) {
			return res.status(400).json({ message: 'Invalid password' });
		}

		const existingUserWithNewEmail = await User.findOne({ email: newEmail });
		if (existingUserWithNewEmail && existingUserWithNewEmail._id.toString() !== userId) {
			return res.status(400).json({ message: 'Email already in use' });
		}

		user.email = newEmail;
		await user.save();

		res.status(200).json({ message: 'Email changed successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const deleteAccount = async (req, res) => {
	try {
		const { password } = req.body;
		const userId = req.userData.userId;

		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		const isPasswordCorrect = await bcrypt.compare(password, user.password);
		if (!isPasswordCorrect) {
			return res.status(400).json({ message: 'Invalid password' });
		}

		await Project.deleteMany({ user: userId });
		await TimeEntry.deleteMany({ user: userId });
		await user.deleteOne();

		res.status(200).json({ message: 'Account deleted successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

// Admin functions
const getAllUsers = async (req, res) => {
	try {
		const users = await User.find({}, '-password'); // Exclude password
		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const deleteUser = async (req, res) => {
	try {
		const { id } = req.params;

		const user = await User.findById(id);
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		await Project.deleteMany({ user: id });
		await TimeEntry.deleteMany({ user: id });
		await user.deleteOne();

		res.status(200).json({ message: 'User and associated data deleted successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const updateUserEmailByAdmin = async (req, res) => {
	try {
		const { id } = req.params;
		const { email } = req.body;

		const user = await User.findById(id);
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		const existingUserWithNewEmail = await User.findOne({ email });
		if (existingUserWithNewEmail && existingUserWithNewEmail._id.toString() !== id) {
			return res.status(400).json({ message: 'Email already in use' });
		}

		user.email = email;
		await user.save();

		res.status(200).json({ message: 'User email updated successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const updateUserPasswordByAdmin = async (req, res) => {
	try {
		const { id } = req.params;
		const { newPassword } = req.body;

		const user = await User.findById(id);
		if (!user) {
			return res.status(404).json({ message: 'User not found' });
		}

		user.password = await bcrypt.hash(newPassword, 12);
		await user.save();

		res.status(200).json({ message: 'User password updated successfully' });
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const getUserProjectsByAdmin = async (req, res) => {
	try {
		const { id } = req.params; // User ID
		const projects = await Project.find({ user: id });
		res.status(200).json(projects);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

module.exports = {
	register,
	login,
	changePassword,
	changeEmail,
	deleteAccount,
	getAllUsers,
	deleteUser,
	updateUserEmailByAdmin,
	updateUserPasswordByAdmin,
	getUserProjectsByAdmin,
};
