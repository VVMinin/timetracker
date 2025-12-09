const initialState = {
	projects: [],
	loading: false,
	error: null,
};

const projectReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'PROJECTS_REQUEST':
			return { ...state, loading: true, error: null };
		case 'GET_PROJECTS_SUCCESS':
			return { ...state, loading: false, projects: action.payload };
		case 'CREATE_PROJECT_SUCCESS':
			return {
				...state,
				loading: false,
				projects: [...state.projects, action.payload],
			};
		case 'GET_PROJECT_SUCCESS':
			return {
				...state,
				loading: false,
				projects: state.projects.map((p) =>
					p._id === action.payload._id ? action.payload : p,
				),
			};
		case 'UPDATE_PROJECT_SUCCESS':
			return {
				...state,
				loading: false,
				projects: state.projects.map((p) =>
					p._id === action.payload._id ? action.payload : p,
				),
			};
		case 'DELETE_PROJECT_SUCCESS':
			return {
				...state,
				loading: false,
				projects: state.projects.filter((p) => p._id !== action.payload),
			};
		case 'PROJECTS_FAILURE':
			return { ...state, loading: false, error: action.payload };
		default:
			return state;
	}
};

export default projectReducer;
