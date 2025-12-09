const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const timeEntryRoutes = require('./routes/timeEntryRoutes');
const adminRoutes = require('./routes/adminRoutes'); // Import admin routes

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/time-entries', timeEntryRoutes);
app.use('/api/admin', adminRoutes); // Use admin routes

const PORT = process.env.PORT || 5000;
const MONGO_URI = 'mongodb+srv://mininFrontend:passtime@cluster0.qeyqy8j.mongodb.net/?appName=Cluster0';

mongoose
	.connect(MONGO_URI)
	.then(() => console.log('MongoDB connected'))
	.catch((err) => console.error(err));

app.get('/', (req, res) => {
	res.send('Time Tracker API is running');
});

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
