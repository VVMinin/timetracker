const initialState = {
	user: localStorage.getItem('userId')
		? {
				userId: localStorage.getItem('userId'),
				role: localStorage.getItem('userRole'),
				email: localStorage.getItem('userEmail'), // Add user email
		  }
		: null,
	loading: false,
	error: null,
	adminUsers: [], // For admin to view all users
	adminSelectedUserProjects: [], // For admin to view a specific user's projects
};

const authReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'AUTH_REQUEST':
		case 'ADMIN_REQUEST':
			return { ...state, loading: true, error: null };
		case 'AUTH_SUCCESS':
			return { ...state, loading: false, user: action.payload };
		case 'AUTH_FAILURE':
		case 'ADMIN_FAILURE':
			return { ...state, loading: false, error: action.payload, user: null };
		case 'LOGOUT':
			return { ...state, user: null, adminUsers: [], adminSelectedUserProjects: [] };
		case 'GET_ALL_USERS_SUCCESS':
			return { ...state, loading: false, adminUsers: action.payload };
		case 'DELETE_USER_SUCCESS':
			return {
				...state,
				loading: false,
				adminUsers: state.adminUsers.filter((user) => user._id !== action.payload),
			};
		case 'UPDATE_USER_EMAIL_SUCCESS':
			return {
				...state,
				loading: false,
				adminUsers: state.adminUsers.map((user) =>
					user._id === action.payload.userId
						? { ...user, email: action.payload.email }
						: user,
				),
			};
		case 'UPDATE_USER_PASSWORD_SUCCESS':
			return { ...state, loading: false }; // Password update doesn't change user data directly visible
		case 'GET_USER_PROJECTS_SUCCESS':
			return { ...state, loading: false, adminSelectedUserProjects: action.payload.projects };
		default:
			return state;
	}
};

export default authReducer;
