const { Schema, model } = require('mongoose');

const TimeEntrySchema = new Schema(
	{
		project: {
			type: Schema.Types.ObjectId,
			ref: 'Project',
			required: true,
		},
		user: {
			type: Schema.Types.ObjectId,
			ref: 'User',
			required: true,
		},
		startTime: {
			type: Date,
			required: true,
		},
		endTime: {
			type: Date,
		},
		duration: {
			type: Number, // Duration in seconds
		},
	},
	{
		timestamps: true,
	},
);

module.exports = model('TimeEntry', TimeEntrySchema);
