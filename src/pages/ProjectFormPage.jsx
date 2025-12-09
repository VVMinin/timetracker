import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
	createProject,
	getProjectById,
	updateProject,
	deleteProject,
} from '../store/actions/projectActions';

const ProjectFormPage = () => {
	const [form, setForm] = useState({
		name: '',
		description: '',
	});
	const { id } = useParams();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const { loading, error, projects } = useSelector((state) => state.projects);
	const isEditMode = Boolean(id);

	useEffect(() => {
		if (isEditMode) {
			const project = projects.find((p) => p._id === id);
			if (project) {
				setForm({ name: project.name, description: project.description });
			} else {
				dispatch(getProjectById(id)).then((data) => {
					if (data) {
						setForm({ name: data.name, description: data.description });
					}
				});
			}
		}
	}, [isEditMode, id, dispatch, projects]);

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (isEditMode) {
			dispatch(updateProject(id, form, navigate));
		} else {
			dispatch(createProject(form, navigate));
		}
	};

	const handleDelete = () => {
		if (window.confirm('Are you sure you want to delete this project?')) {
			dispatch(deleteProject(id, navigate));
		}
	};

	return (
		<div>
			<h1>{isEditMode ? 'Edit Project' : 'Create Project'}</h1>
			<form onSubmit={handleSubmit}>
				<div>
					<label htmlFor="name">Name</label>
					<input
						type="text"
						name="name"
						id="name"
						value={form.name}
						onChange={handleChange}
						required
					/>
				</div>
				<div>
					<label htmlFor="description">Description</label>
					<textarea
						name="description"
						id="description"
						value={form.description}
						onChange={handleChange}
					/>
				</div>
				<button type="submit" disabled={loading}>
					{loading ? 'Saving...' : 'Save Project'}
				</button>
				{error && <p style={{ color: 'red' }}>{error}</p>}
			</form>
			{isEditMode && (
				<button onClick={handleDelete} disabled={loading}>
					{loading ? 'Deleting...' : 'Delete Project'}
				</button>
			)}
		</div>
	);
};

export default ProjectFormPage;
