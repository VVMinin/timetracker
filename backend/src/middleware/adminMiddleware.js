module.exports = (req, res, next) => {
	if (req.method === 'OPTIONS') {
		return next();
	}

	try {
		// Ensure req.userData and req.userData.role exist
		if (!req.userData || req.userData.role !== 'admin') {
			return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
		}
		next();
	} catch (err) {
		return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
	}
};
