import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_URL = `${API_BASE_URL}/api/auth`;
const ADMIN_API_URL = `${API_BASE_URL}/api/admin`;

const getAuthHeaders = () => {
	const token = localStorage.getItem('token');
	return {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	};
};

export const register = (email, password) => async (dispatch) => {
	dispatch({ type: 'AUTH_REQUEST' });
	try {
		await axios.post(`${API_URL}/register`, { email, password });
		dispatch(login(email, password));
	} catch (error) {
		dispatch({
			type: 'AUTH_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong during register',
		});
	}
};

export const login = (email, password) => async (dispatch) => {
	dispatch({ type: 'AUTH_REQUEST' });
	try {
		const { data } = await axios.post(`${API_URL}/login`, {
			email,
			password,
		});
		localStorage.setItem('token', data.token);
		localStorage.setItem('userId', data.userId);
		localStorage.setItem('userRole', data.role); // Save user role
		localStorage.setItem('userEmail', email); // Save user email for display
		dispatch({ type: 'AUTH_SUCCESS', payload: { userId: data.userId, role: data.role, email: email } });
	} catch (error) {
		dispatch({
			type: 'AUTH_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong during login',
		});
	}
};

export const logout = () => (dispatch) => {
	localStorage.removeItem('token');
	localStorage.removeItem('userId');
	localStorage.removeItem('userRole'); // Remove user role
	localStorage.removeItem('userEmail'); // Remove user email
	dispatch({ type: 'LOGOUT' });
};

export const changePassword =
	(currentPassword, newPassword) => async (dispatch) => {
		dispatch({ type: 'AUTH_REQUEST' });
		try {
			const { data } = await axios.post(
				`${API_URL}/change-password`,
				{ currentPassword, newPassword },
				getAuthHeaders(),
			);
			dispatch({ type: 'AUTH_SUCCESS', payload: data.message });
		} catch (error) {
			dispatch({
				type: 'AUTH_FAILURE',
				payload:
					error.response?.data?.message ||
					'Something went wrong changing password',
			});
		}
	};

export const changeEmail = (newEmail, password) => async (dispatch) => {
	dispatch({ type: 'AUTH_REQUEST' });
	try {
		const { data } = await axios.post(
			`${API_URL}/change-email`,
			{ newEmail, password },
			getAuthHeaders(),
		);
		localStorage.setItem('userEmail', newEmail); // Update user email in localStorage
		dispatch({ type: 'AUTH_SUCCESS', payload: data.message });
	} catch (error) {
		dispatch({
			type: 'AUTH_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong changing email',
		});
	}
};

export const deleteAccount = (password) => async (dispatch) => {
	dispatch({ type: 'AUTH_REQUEST' });
	try {
		const { data } = await axios.delete(`${API_URL}/delete-account`, {
			...getAuthHeaders(),
			data: { password }, // For DELETE requests with body
		});
		dispatch({ type: 'LOGOUT' });
		alert(data.message);
	} catch (error) {
		dispatch({
			type: 'AUTH_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong deleting account',
		});
	}
};

// Admin actions
export const getAllUsers = () => async (dispatch) => {
	dispatch({ type: 'ADMIN_REQUEST' });
	try {
		const { data } = await axios.get(`${ADMIN_API_URL}/users`, getAuthHeaders());
		dispatch({ type: 'GET_ALL_USERS_SUCCESS', payload: data });
	} catch (error) {
		dispatch({
			type: 'ADMIN_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong fetching users',
		});
	}
};

export const deleteUser = (userId) => async (dispatch) => {
	dispatch({ type: 'ADMIN_REQUEST' });
	try {
		await axios.delete(`${ADMIN_API_URL}/users/${userId}`, getAuthHeaders());
		dispatch({ type: 'DELETE_USER_SUCCESS', payload: userId });
	} catch (error) {
		dispatch({
			type: 'ADMIN_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong deleting user',
		});
	}
};

export const updateUserEmailByAdmin = (userId, email) => async (dispatch) => {
	dispatch({ type: 'ADMIN_REQUEST' });
	try {
		await axios.put(
			`${ADMIN_API_URL}/users/${userId}/email`,
			{ email },
			getAuthHeaders(),
		);
		dispatch({ type: 'UPDATE_USER_EMAIL_SUCCESS', payload: { userId, email } });
	} catch (error) {
		dispatch({
			type: 'ADMIN_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong updating user email',
		});
	}
};

export const updateUserPasswordByAdmin =
	(userId, newPassword) => async (dispatch) => {
		dispatch({ type: 'ADMIN_REQUEST' });
		try {
			await axios.put(
				`${ADMIN_API_URL}/users/${userId}/password`,
				{ newPassword },
				getAuthHeaders(),
			);
			dispatch({ type: 'UPDATE_USER_PASSWORD_SUCCESS', payload: userId });
		} catch (error) {
			dispatch({
				type: 'ADMIN_FAILURE',
				payload:
					error.response?.data?.message ||
					'Something went wrong updating user password',
			});
		}
	};

export const getUserProjectsByAdmin = (userId) => async (dispatch) => {
	dispatch({ type: 'ADMIN_REQUEST' });
	try {
		const { data } = await axios.get(
			`${ADMIN_API_URL}/users/${userId}/projects`,
			getAuthHeaders(),
		);
		dispatch({ type: 'GET_USER_PROJECTS_SUCCESS', payload: { userId, projects: data } });
		return data;
	} catch (error) {
		dispatch({
			type: 'ADMIN_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong fetching user projects',
		});
	}
};
