const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
	if (req.method === 'OPTIONS') {
		return next();
	}

	try {
		const token = req.headers.authorization.split(' ')[1]; // "Bearer TOKEN"

		if (!token) {
			return res.status(401).json({ message: 'Authentication failed!' });
		}

		const decodedToken = jwt.verify(token, 'jwt-secret-key');
		req.userData = { userId: decodedToken.userId, role: decodedToken.role }; // Extract role
		next();
	} catch (err) {
		return res.status(401).json({ message: 'Authentication failed!' });
	}
};
