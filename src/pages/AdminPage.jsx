import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	getAllUsers,
	deleteUser,
	updateUserEmailByAdmin,
	updateUserPasswordByAdmin,
	getUserProjectsByAdmin,
} from '../store/actions/authActions';
import styles from './AdminPage.module.css';

const AdminPage = () => {
	const dispatch = useDispatch();
	const { adminUsers, loading, error, adminSelectedUserProjects } = useSelector(
		(state) => state.auth,
	);

	const [selectedUserId, setSelectedUserId] = useState(null);
	const [editEmail, setEditEmail] = useState('');
	const [editPassword, setEditPassword] = useState('');
	const [showProjects, setShowProjects] = useState(false);

	useEffect(() => {
		dispatch(getAllUsers());
	}, [dispatch]);

	const handleDeleteUser = (userId) => {
		if (window.confirm('Are you sure you want to delete this user?')) {
			dispatch(deleteUser(userId));
		}
	};

	const handleEditEmail = (userId, currentEmail) => {
		setSelectedUserId(userId);
		setEditEmail(currentEmail);
		setEditPassword('');
		setShowProjects(false);
	};

	const handleUpdateEmail = (userId) => {
		if (editEmail) {
			dispatch(updateUserEmailByAdmin(userId, editEmail));
			setSelectedUserId(null);
			setEditEmail('');
		}
	};

	const handleEditPassword = (userId) => {
		setSelectedUserId(userId);
		setEditEmail('');
		setEditPassword('');
		setShowProjects(false);
	};

	const handleUpdatePassword = (userId) => {
		if (editPassword) {
			dispatch(updateUserPasswordByAdmin(userId, editPassword));
			setSelectedUserId(null);
			setEditPassword('');
		}
	};

	const handleViewProjects = (userId) => {
		setSelectedUserId(userId);
		setShowProjects(true);
		dispatch(getUserProjectsByAdmin(userId));
	};

	if (loading) {
		return <div className={styles.adminContainer}>Loading...</div>;
	}

	if (error) {
		return (
			<div className={styles.adminContainer}>
				<p className={styles.error}>Error: {error}</p>
			</div>
		);
	}

	return (
		<div className={styles.adminContainer}>
			<h1>Admin Panel</h1>

			<section className={styles.usersSection}>
				<h2>Users</h2>
				{adminUsers.length === 0 ? (
					<p>No users found.</p>
				) : (
					<ul className={styles.userList}>
						{adminUsers.map((user) => (
							<li key={user._id} className={styles.userItem}>
								<span>
									{user.email} ({user.role})
								</span>
								<div className={styles.userActions}>
									<button onClick={() => handleEditEmail(user._id, user.email)}>
										Edit Email
									</button>
									<button onClick={() => handleEditPassword(user._id)}>
										Edit Password
									</button>
									<button onClick={() => handleViewProjects(user._id)}>
										View Projects
									</button>
									<button
										onClick={() => handleDeleteUser(user._id)}
										className={styles.deleteButton}
									>
										Delete User
									</button>
								</div>

								{selectedUserId === user._id && !showProjects && (
									<div className={styles.editForm}>
										{editEmail && (
											<div>
												<input
													type="email"
													value={editEmail}
													onChange={(e) => setEditEmail(e.target.value)}
												/>
												<button onClick={() => handleUpdateEmail(user._id)}>
													Save Email
												</button>
											</div>
										)}
										{editPassword !== null && (
											<div>
												<input
													type="password"
													value={editPassword}
													onChange={(e) => setEditPassword(e.target.value)}
													placeholder="New Password"
												/>
												<button onClick={() => handleUpdatePassword(user._id)}>
													Save Password
												</button>
											</div>
										)}
									</div>
								)}

								{selectedUserId === user._id && showProjects && (
									<div className={styles.userProjects}>
										<h3>Projects for {user.email}</h3>
										{adminSelectedUserProjects.length === 0 ? (
											<p>No projects for this user.</p>
										) : (
											<ul>
												{adminSelectedUserProjects.map((project) => (
													<li key={project._id}>{project.name}</li>
												))}
											</ul>
										)}
									</div>
								)}
							</li>
						))}
					</ul>
				)}
			</section>
		</div>
	);
};

export default AdminPage;
