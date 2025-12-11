import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_URL = `${API_BASE_URL}/api/time-entries`;

const getAuthHeaders = () => {
	const token = localStorage.getItem('token');
	return {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	};
};

export const startTimeEntry = (projectId) => async (dispatch) => {
	dispatch({ type: 'TIME_ENTRY_REQUEST' });
	try {
		const { data } = await axios.post(
			`${API_URL}/start`,
			{ projectId },
			getAuthHeaders(),
		);
		dispatch({ type: 'START_TIME_ENTRY_SUCCESS', payload: data });
	} catch (error) {
		dispatch({
			type: 'TIME_ENTRY_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong starting time entry',
		});
	}
};

export const stopTimeEntry = () => async (dispatch) => {
	dispatch({ type: 'TIME_ENTRY_REQUEST' });
	try {
		const { data } = await axios.post(`${API_URL}/stop`, {}, getAuthHeaders());
		dispatch({ type: 'STOP_TIME_ENTRY_SUCCESS', payload: data });
	} catch (error) {
		dispatch({
			type: 'TIME_ENTRY_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong stopping time entry',
		});
	}
};

export const createManualTimeEntry =
	(projectId, startTime, endTime) => async (dispatch) => {
		dispatch({ type: 'TIME_ENTRY_REQUEST' });
		try {
			const { data } = await axios.post(
				`${API_URL}/manual`,
				{ projectId, startTime, endTime },
				getAuthHeaders(),
			);
			dispatch({ type: 'CREATE_MANUAL_TIME_ENTRY_SUCCESS', payload: data });
		} catch (error) {
			dispatch({
				type: 'TIME_ENTRY_FAILURE',
				payload:
					error.response?.data?.message ||
					'Something went wrong creating manual time entry',
			});
		}
	};

export const getTimeEntries = (params = {}) => async (dispatch) => {
	dispatch({ type: 'TIME_ENTRY_REQUEST' });
	try {
		const queryString = new URLSearchParams(params).toString();
		const { data } = await axios.get(`${API_URL}?${queryString}`, getAuthHeaders());
		dispatch({ type: 'GET_TIME_ENTRIES_SUCCESS', payload: data });
	} catch (error) {
		dispatch({
			type: 'TIME_ENTRY_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong fetching time entries',
		});
	}
};

export const getActiveTimeEntry = () => async (dispatch) => {
	dispatch({ type: 'TIME_ENTRY_REQUEST' });
	try {
		const { data } = await axios.get(API_URL, getAuthHeaders());
		const activeEntry = data.timeEntries.find((entry) => !entry.endTime) || null; // Fix: set to null if not found
		dispatch({ type: 'GET_ACTIVE_TIME_ENTRY_SUCCESS', payload: activeEntry });
	} catch (error) {
		dispatch({
			type: 'TIME_ENTRY_FAILURE',
			payload:
				error.response?.data?.message || 'Something went wrong fetching active time entry',
		});
	}
};
