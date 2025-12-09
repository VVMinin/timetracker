const initialState = {
	timeEntries: [],
	activeEntry: null,
	loading: false,
	error: null,
	totalCount: 0,
	page: 1,
	pages: 1,
};

const timeEntryReducer = (state = initialState, action) => {
	switch (action.type) {
		case 'TIME_ENTRY_REQUEST':
			return { ...state, loading: true, error: null };
		case 'START_TIME_ENTRY_SUCCESS':
			return {
				...state,
				loading: false,
				activeEntry: action.payload,
				timeEntries: [...state.timeEntries, action.payload],
			};
		case 'STOP_TIME_ENTRY_SUCCESS':
			return {
				...state,
				loading: false,
				activeEntry: null,
				timeEntries: state.timeEntries.map((entry) =>
					entry._id === action.payload._id ? action.payload : entry,
				),
			};
		case 'CREATE_MANUAL_TIME_ENTRY_SUCCESS':
			return {
				...state,
				loading: false,
				timeEntries: [...state.timeEntries, action.payload],
			};
		case 'GET_TIME_ENTRIES_SUCCESS':
			return {
				...state,
				loading: false,
				timeEntries: action.payload.timeEntries,
				totalCount: action.payload.totalCount,
				page: action.payload.page,
				pages: action.payload.pages,
			};
		case 'GET_ACTIVE_TIME_ENTRY_SUCCESS':
			return { ...state, loading: false, activeEntry: action.payload };
		case 'TIME_ENTRY_FAILURE':
			return { ...state, loading: false, error: action.payload };
		default:
			return state;
	}
};

export default timeEntryReducer;
