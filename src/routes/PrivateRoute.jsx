import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = ({ requiredRole }) => {
	const { user } = useSelector((state) => state.auth);

	if (!user) {
		return <Navigate to="/auth" />;
	}

	if (requiredRole && user.role !== requiredRole) {
		return <Navigate to="/" />; // Redirect to home or a forbidden page
	}

	return <Outlet />;
};

export default PrivateRoute;
