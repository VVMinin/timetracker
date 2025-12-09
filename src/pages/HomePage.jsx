import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from '../store/actions/projectActions';
import {
	startTimeEntry,
	stopTimeEntry,
	getActiveTimeEntry,
	createManualTimeEntry,
} from '../store/actions/timeEntryActions';
import styles from './HomePage.module.css';

const HomePage = () => {
	const dispatch = useDispatch();
	const { user } = useSelector((state) => state.auth);
	const { projects, loading: projectsLoading, error: projectsError } = useSelector(
		(state) => state.projects,
	);
	const {
		activeEntry,
		loading: timeEntriesLoading,
		error: timeEntriesError,
	} = useSelector((state) => state.timeEntries);

	const [selectedProjectId, setSelectedProjectId] = useState('');
	const [manualEntryForm, setManualEntryForm] = useState({
		projectId: '',
		startDate: '',
		startTime: '',
		endDate: '',
		endTime: '',
	});

	// Debugging logs
	console.log('Projects in HomePage:', projects);
	console.log('Selected Project ID in HomePage:', selectedProjectId);

	useEffect(() => {
		if (user) {
			dispatch(getProjects());
			dispatch(getActiveTimeEntry());
		}
	}, [dispatch, user]);

	useEffect(() => {
		if (activeEntry && activeEntry.project) {
			setSelectedProjectId(activeEntry.project._id);
		} else if (!activeEntry && projects.length > 0 && !selectedProjectId) {
			setSelectedProjectId(projects[0]._id);
		}
	}, [activeEntry, projects, selectedProjectId]);

	useEffect(() => {
		if (projects.length > 0 && !manualEntryForm.projectId) {
			setManualEntryForm((prev) => ({ ...prev, projectId: projects[0]._id }));
		}
	}, [projects, manualEntryForm.projectId]);

	const handleStartTimer = () => {
		if (selectedProjectId) {
			dispatch(startTimeEntry(selectedProjectId));
		} else {
			alert('Please select a project to start the timer.');
		}
	};

	const handleStopTimer = () => {
		dispatch(stopTimeEntry());
	};

	const handleManualEntryChange = (e) => {
		setManualEntryForm({ ...manualEntryForm, [e.target.name]: e.target.value });
	};

	const handleManualSubmit = (e) => {
		e.preventDefault();
		const { projectId, startDate, startTime, endDate, endTime } = manualEntryForm;

		if (!projectId || !startDate || !startTime || !endDate || !endTime) {
			alert('Please fill all fields for manual time entry.');
			return;
		}

		const startDateTime = new Date(`${startDate}T${startTime}`);
		const endDateTime = new Date(`${endDate}T${endTime}`);
		const now = new Date();

		if (startDateTime >= endDateTime) {
			alert('End time cannot be earlier than or equal to start time.');
			return;
		}

		if (endDateTime > now) {
			alert('End time cannot be in the future.');
			return;
		}

		dispatch(createManualTimeEntry(projectId, startDateTime, endDateTime));
		setManualEntryForm({
			projectId: projects.length > 0 ? projects[0]._id : '',
			startDate: '',
			startTime: '',
			endDate: '',
			endTime: '',
		});
	};

	if (projectsLoading || timeEntriesLoading) {
		return <div className={styles.homeContainer}>Loading...</div>;
	}

	if (projectsError || timeEntriesError) {
		return (
			<div className={styles.homeContainer}>
				<p className={styles.error}>
					Error: {projectsError ? projectsError : timeEntriesError}
				</p>
				{/* Removed Logout button */}
			</div>
		);
	}

	return (
		<div className={styles.homeContainer}>
			<h1>Home Page</h1>
			<p className={styles.welcomeMessage}>Welcome to the time tracker!</p>

			<div className={styles.timerControls}>
				<div className={styles.formGroup}>
					<label htmlFor="project-select">Select Project:</label>
					<select
						id="project-select"
						value={selectedProjectId}
						onChange={(e) => setSelectedProjectId(e.target.value)}
						disabled={activeEntry !== null}
					>
						<option value="">--Please choose an option--</option>
						{projects.map((project) => (
							<option key={project._id} value={project._id}>
								{project.name}
							</option>
						))}
					</select>
				</div>

				{activeEntry ? (
					<div className={styles.activeTimer}>
						<p>
							Active timer for:{' '}
							{activeEntry.project ? activeEntry.project.name : 'Unknown Project'}
						</p>
						<button onClick={handleStopTimer} className={styles.actionButton}>
							Stop Timer
						</button>
					</div>
				) : (
					<button
						onClick={handleStartTimer}
						disabled={!selectedProjectId}
						className={styles.actionButton}
					>
						Start Timer
					</button>
				)}
			</div>

			<section className={styles.manualEntrySection}>
				<h2>Manual Time Entry</h2>
				<form onSubmit={handleManualSubmit} className={styles.manualEntryForm}>
					<div className={styles.formGroup}>
						<label htmlFor="manual-project-select">Project:</label>
						<select
							id="manual-project-select"
							name="projectId"
							value={manualEntryForm.projectId}
							onChange={handleManualEntryChange}
						>
							<option value="">--Select Project--</option>
							{projects.map((project) => (
								<option key={project._id} value={project._id}>
									{project.name}
								</option>
							))}
						</select>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="startDate">Start Date:</label>
						<input
							type="date"
							id="startDate"
							name="startDate"
							value={manualEntryForm.startDate}
							onChange={handleManualEntryChange}
						/>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="startTime">Start Time:</label>
						<input
							type="time"
							id="startTime"
							name="startTime"
							value={manualEntryForm.startTime}
							onChange={handleManualEntryChange}
						/>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="endDate">End Date:</label>
						<input
							type="date"
							id="endDate"
							name="endDate"
							value={manualEntryForm.endDate}
							onChange={handleManualEntryChange}
						/>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="endTime">End Time:</label>
						<input
							type="time"
							id="endTime"
							name="endTime"
							value={manualEntryForm.endTime}
							onChange={handleManualEntryChange}
						/>
					</div>
					<button type="submit" className={styles.actionButton}>
						Add Manual Entry
					</button>
				</form>
			</section>

			{/* Removed Logout button */}
		</div>
	);
};

export default HomePage;
