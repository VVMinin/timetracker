const TimeEntry = require('../models/TimeEntry');

const startTimeEntry = async (req, res) => {
	try {
		const { projectId } = req.body;
		const activeEntry = await TimeEntry.findOne({
			user: req.userData.userId,
			endTime: null,
		});

		if (activeEntry) {
			return res
				.status(400)
				.json({ message: 'You already have an active time entry' });
		}

		const newEntry = new TimeEntry({
			project: projectId,
			user: req.userData.userId,
			startTime: new Date(),
		});

		await newEntry.save();
		res.status(201).json(newEntry);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const stopTimeEntry = async (req, res) => {
	try {
		const activeEntry = await TimeEntry.findOne({
			user: req.userData.userId,
			endTime: null,
		});

		if (!activeEntry) {
			return res.status(404).json({ message: 'No active time entry found' });
		}

		activeEntry.endTime = new Date();
		activeEntry.duration = Math.floor(
			(activeEntry.endTime - activeEntry.startTime) / 1000,
		); // in seconds

		await activeEntry.save();
		res.status(200).json(activeEntry);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const createManualTimeEntry = async (req, res) => {
	try {
		const { projectId, startTime, endTime } = req.body;
		const userId = req.userData.userId;

		const start = new Date(startTime);
		const end = new Date(endTime);
		const now = new Date();

		if (start >= end) {
			return res
				.status(400)
				.json({ message: 'End time cannot be earlier than or equal to start time.' });
		}
		if (end > now) {
			return res.status(400).json({ message: 'End time cannot be in the future.' });
		}

		const duration = Math.floor((end - start) / 1000); // in seconds

		const newEntry = new TimeEntry({
			project: projectId,
			user: userId,
			startTime: start,
			endTime: end,
			duration: duration,
		});

		await newEntry.save();
		res.status(201).json(newEntry);
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

const getTimeEntries = async (req, res) => {
	try {
		const { projectId, sortBy, sortOrder, page, limit } = req.query;
		const query = { user: req.userData.userId };

		if (projectId) {
			query.project = projectId;
		}

		const sortOptions = {};
		if (sortBy) {
			sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
		} else {
			sortOptions.startTime = -1; // Default sort
		}

		const pageNumber = parseInt(page) || 1;
		const limitNumber = parseInt(limit) || 10;
		const skip = (pageNumber - 1) * limitNumber;

		const timeEntries = await TimeEntry.find(query)
			.populate('project', 'name')
			.sort(sortOptions)
			.skip(skip)
			.limit(limitNumber);

		const totalCount = await TimeEntry.countDocuments(query);

		res.status(200).json({
			timeEntries,
			totalCount,
			page: pageNumber,
			pages: Math.ceil(totalCount / limitNumber),
		});
	} catch (error) {
		res.status(500).json({ message: 'Something went wrong' });
	}
};

module.exports = {
	startTimeEntry,
	stopTimeEntry,
	getTimeEntries,
	createManualTimeEntry,
};
