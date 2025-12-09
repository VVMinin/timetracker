import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProjects, deleteProject } from '../store/actions/projectActions';
import { Link, useNavigate } from 'react-router-dom';
import styles from './ProjectsPage.module.css';

const ProjectsPage = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { projects, loading, error } = useSelector((state) => state.projects);

	useEffect(() => {
		dispatch(getProjects());
	}, [dispatch]);

	const handleDelete = (id) => {
		if (window.confirm('Are you sure you want to delete this project?')) {
			dispatch(deleteProject(id, navigate));
		}
	};

	if (loading) {
		return <div className={styles.projectsContainer}>Loading...</div>;
	}

	if (error) {
		return (
			<div className={styles.projectsContainer}>
				<p className={styles.error}>Error: {error}</p>
			</div>
		);
	}

	return (
		<div className={styles.projectsContainer}>
			<h1>Projects</h1>
			<Link to="/projects/new" className={styles.createProjectLink}>
				Create Project
			</Link>
			{projects.length === 0 ? (
				<p className={styles.noProjects}>No projects found. Create one!</p>
			) : (
				<ul className={styles.projectsList}>
					{projects.map((project) => (
						<li key={project._id} className={styles.projectItem}>
							<Link to={`/projects/${project._id}/edit`}>{project.name}</Link>
							<button
								onClick={() => handleDelete(project._id)}
								className={styles.deleteButton}
							>
								Delete
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

export default ProjectsPage;
