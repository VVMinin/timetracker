import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects } from '../store/actions/projectActions';
import { getTimeEntries } from '../store/actions/timeEntryActions';
import { Bar } from 'react-chartjs-2';
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	Title,
	Tooltip,
	Legend,
} from 'chart.js';
import styles from './AnalyticsPage.module.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AnalyticsPage = () => {
	const dispatch = useDispatch();
	const { projects } = useSelector((state) => state.projects);
	const { timeEntries, loading, error, page, pages } = useSelector(
		(state) => state.timeEntries,
	);

	const [filters, setFilters] = useState({
		projectId: '',
		sortBy: 'startTime',
		sortOrder: 'desc',
		page: 1,
		limit: 10,
	});

	useEffect(() => {
		dispatch(getProjects());
	}, [dispatch]);

	useEffect(() => {
		dispatch(getTimeEntries(filters));
	}, [dispatch, filters]);

	const handleFilterChange = (e) => {
		setFilters({ ...filters, [e.target.name]: e.target.value, page: 1 });
	};

	const handlePageChange = (newPage) => {
		setFilters({ ...filters, page: newPage });
	};

	const projectDurations = timeEntries.reduce((acc, entry) => {
		if (entry.project && entry.duration) {
			const projectName = entry.project.name;
			acc[projectName] = (acc[projectName] || 0) + entry.duration;
		}
		return acc;
	}, {});

	const chartData = {
		labels: Object.keys(projectDurations),
		datasets: [
			{
				label: 'Total Duration (seconds)',
				data: Object.values(projectDurations),
				backgroundColor: 'rgba(75, 192, 192, 0.6)',
				borderColor: 'rgba(75, 192, 192, 1)',
				borderWidth: 1,
			},
		],
	};

	const chartOptions = {
		responsive: true,
		plugins: {
			legend: {
				position: 'top',
				labels: {
					color: 'var(--text-color)',
				},
			},
			title: {
				display: true,
				text: 'Total Time Spent per Project',
				color: 'var(--text-color)',
			},
		},
		scales: {
			x: {
				ticks: {
					color: 'var(--text-color)',
				},
				grid: {
					color: 'var(--border-color)',
				},
			},
			y: {
				ticks: {
					color: 'var(--text-color)',
				},
				grid: {
					color: 'var(--border-color)',
				},
			},
		},
	};

	if (loading) {
		return <div className={styles.analyticsContainer}>Loading analytics...</div>;
	}

	if (error) {
		return (
			<div className={styles.analyticsContainer}>
				<p className={styles.error}>Error: {error}</p>
			</div>
		);
	}

	return (
		<div className={styles.analyticsContainer}>
			<h1>Analytics</h1>

			<div className={styles.filters}>
				<div className={styles.filterGroup}>
					<label htmlFor="projectFilter">Filter by Project:</label>
					<select
						id="projectFilter"
						name="projectId"
						value={filters.projectId}
						onChange={handleFilterChange}
					>
						<option value="">All Projects</option>
						{projects.map((project) => (
							<option key={project._id} value={project._id}>
								{project.name}
							</option>
						))}
					</select>
				</div>

				<div className={styles.filterGroup}>
					<label htmlFor="sortBy">Sort By:</label>
					<select
						id="sortBy"
						name="sortBy"
						value={filters.sortBy}
						onChange={handleFilterChange}
					>
						<option value="startTime">Start Time</option>
						<option value="duration">Duration</option>
					</select>
				</div>

				<div className={styles.filterGroup}>
					<label htmlFor="sortOrder">Sort Order:</label>
					<select
						id="sortOrder"
						name="sortOrder"
						value={filters.sortOrder}
						onChange={handleFilterChange}
					>
						<option value="desc">Descending</option>
						<option value="asc">Ascending</option>
					</select>
				</div>
			</div>

			<div className={styles.chartContainer}>
				<Bar data={chartData} options={chartOptions} />
			</div>

			<table className={styles.dataTable}>
				<thead>
					<tr>
						<th>Project</th>
						<th>Start Time</th>
						<th>End Time</th>
						<th>Duration (seconds)</th>
					</tr>
				</thead>
				<tbody>
					{timeEntries.map((entry) => (
						<tr key={entry._id}>
							<td>{entry.project ? entry.project.name : 'N/A'}</td>
							<td>{new Date(entry.startTime).toLocaleString()}</td>
							<td>
								{entry.endTime
									? new Date(entry.endTime).toLocaleString()
									: 'Active'}
							</td>
							<td>{entry.duration || 'N/A'}</td>
						</tr>
					))}
				</tbody>
			</table>

			<div className={styles.pagination}>
				<button
					onClick={() => handlePageChange(page - 1)}
					disabled={page === 1}
				>
					Previous
				</button>
				<span>
					Page {page} of {pages}
				</span>
				<button
					onClick={() => handlePageChange(page + 1)}
					disabled={page === pages}
				>
					Next
				</button>
			</div>
		</div>
	);
};

export default AnalyticsPage;
