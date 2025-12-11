import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_URL = `${API_BASE_URL}/api/projects`;

const getAuthHeaders = () => {
	const token = localStorage.getItem('token');
	return {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	};
};

export const getProjects = () => async (dispatch) => {
	dispatch({ type: 'PROJECTS_REQUEST' });
	try {
		const { data } = await axios.get(API_URL, getAuthHeaders());
		dispatch({ type: 'GET_PROJECTS_SUCCESS', payload: data });
	} catch (error) {
		dispatch({
			type: 'PROJECTS_FAILURE',
			payload: error.response?.data?.message || 'Something went wrong',
		});
	}
};

export const createProject = (projectData, navigate) => async (dispatch) => {
	dispatch({ type: 'PROJECTS_REQUEST' });
	try {
		const { data } = await axios.post(API_URL, projectData, getAuthHeaders());
		dispatch({ type: 'CREATE_PROJECT_SUCCESS', payload: data });
		navigate('/projects');
	} catch (error) {
		dispatch({
			type: 'PROJECTS_FAILURE',
			payload: error.response?.data?.message || 'Something went wrong',
		});
	}
};

export const getProjectById = (id) => async (dispatch) => {
	dispatch({ type: 'PROJECTS_REQUEST' });
	try {
		const { data } = await axios.get(`${API_URL}/${id}`, getAuthHeaders());
		dispatch({ type: 'GET_PROJECT_SUCCESS', payload: data });
		return data;
	} catch (error) {
		dispatch({
			type: 'PROJECTS_FAILURE',
			payload: error.response?.data?.message || 'Something went wrong',
		});
	}
};

export const updateProject = (id, projectData, navigate) => async (dispatch) => {
	dispatch({ type: 'PROJECTS_REQUEST' });
	try {
		const { data } = await axios.put(
			`${API_URL}/${id}`,
			projectData,
			getAuthHeaders(),
		);
		dispatch({ type: 'UPDATE_PROJECT_SUCCESS', payload: data });
		navigate('/projects');
	} catch (error) {
		dispatch({
			type: 'PROJECTS_FAILURE',
			payload: error.response?.data?.message || 'Something went wrong',
		});
	}
};

export const deleteProject = (id, navigate) => async (dispatch) => {
	dispatch({ type: 'PROJECTS_REQUEST' });
	try {
		await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
		dispatch({ type: 'DELETE_PROJECT_SUCCESS', payload: id });
		navigate('/projects');
	} catch (error) {
		dispatch({
			type: 'PROJECTS_FAILURE',
			payload: error.response?.data?.message || 'Something went wrong',
		});
	}
};
