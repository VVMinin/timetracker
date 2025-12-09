import { combineReducers } from 'redux';
import authReducer from './authReducer';
import projectReducer from './projectReducer';
import timeEntryReducer from './timeEntryReducer';

const rootReducer = combineReducers({
	auth: authReducer,
	projects: projectReducer,
	timeEntries: timeEntryReducer,
});

export default rootReducer;
