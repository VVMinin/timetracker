import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	changePassword,
	changeEmail,
	deleteAccount,
} from '../store/actions/authActions';
import styles from './AccountSettingsPage.module.css';

const AccountSettingsPage = () => {
	const dispatch = useDispatch();
	const { loading, error } = useSelector((state) => state.auth);

	const [passwordForm, setPasswordForm] = useState({
		currentPassword: '',
		newPassword: '',
		confirmNewPassword: '',
	});
	const [emailForm, setEmailForm] = useState({
		newEmail: '',
		emailPassword: '',
	});
	const [deleteAccountPassword, setDeleteAccountPassword] = useState('');

	const handlePasswordChange = (e) => {
		setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });
	};

	const handleEmailChange = (e) => {
		setEmailForm({ ...emailForm, [e.target.name]: e.target.value });
	};

	const handleSubmitPasswordChange = (e) => {
		e.preventDefault();
		if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
			alert('New password and confirmation do not match.');
			return;
		}
		dispatch(
			changePassword(passwordForm.currentPassword, passwordForm.newPassword),
		);
		setPasswordForm({
			currentPassword: '',
			newPassword: '',
			confirmNewPassword: '',
		});
	};

	const handleSubmitEmailChange = (e) => {
		e.preventDefault();
		dispatch(changeEmail(emailForm.newEmail, emailForm.emailPassword));
		setEmailForm({ newEmail: '', emailPassword: '' });
	};

	const handleDeleteAccount = (e) => {
		e.preventDefault();
		if (
			window.confirm(
				'Are you sure you want to delete your account? This action cannot be undone.',
			)
		) {
			dispatch(deleteAccount(deleteAccountPassword));
		}
	};

	return (
		<div className={styles.settingsContainer}>
			<h1>Account Settings</h1>

			{error && <p className={styles.error}>{error}</p>}

			<section className={styles.settingsSection}>
				<h2>Change Password</h2>
				<form onSubmit={handleSubmitPasswordChange} className={styles.settingsForm}>
					<div className={styles.formGroup}>
						<label htmlFor="currentPassword">Current Password</label>
						<input
							type="password"
							name="currentPassword"
							id="currentPassword"
							value={passwordForm.currentPassword}
							onChange={handlePasswordChange}
							required
						/>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="newPassword">New Password</label>
						<input
							type="password"
							name="newPassword"
							id="newPassword"
							value={passwordForm.newPassword}
							onChange={handlePasswordChange}
							required
						/>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="confirmNewPassword">Confirm New Password</label>
						<input
							type="password"
							name="confirmNewPassword"
							id="confirmNewPassword"
							value={passwordForm.confirmNewPassword}
							onChange={handlePasswordChange}
							required
						/>
					</div>
					<button type="submit" disabled={loading} className={styles.submitButton}>
						{loading ? 'Changing...' : 'Change Password'}
					</button>
				</form>
			</section>

			<section className={styles.settingsSection}>
				<h2>Change Email</h2>
				<form onSubmit={handleSubmitEmailChange} className={styles.settingsForm}>
					<div className={styles.formGroup}>
						<label htmlFor="newEmail">New Email</label>
						<input
							type="email"
							name="newEmail"
							id="newEmail"
							value={emailForm.newEmail}
							onChange={handleEmailChange}
							required
						/>
					</div>
					<div className={styles.formGroup}>
						<label htmlFor="emailPassword">Your Password</label>
						<input
							type="password"
							name="emailPassword"
							id="emailPassword"
							value={emailForm.emailPassword}
							onChange={handleEmailChange}
							required
						/>
					</div>
					<button type="submit" disabled={loading} className={styles.submitButton}>
						{loading ? 'Changing...' : 'Change Email'}
					</button>
				</form>
			</section>

			<section className={styles.settingsSection}>
				<h2>Delete Account</h2>
				<form onSubmit={handleDeleteAccount} className={styles.settingsForm}>
					<div className={styles.formGroup}>
						<label htmlFor="deleteAccountPassword">Your Password</label>
						<input
							type="password"
							name="deleteAccountPassword"
							id="deleteAccountPassword"
							value={deleteAccountPassword}
							onChange={(e) => setDeleteAccountPassword(e.target.value)}
							required
						/>
					</div>
					<button
						type="submit"
						disabled={loading}
						className={`${styles.submitButton} ${styles.deleteButton}`}
					>
						{loading ? 'Deleting...' : 'Delete Account'}
					</button>
				</form>
			</section>
		</div>
	);
};

export default AccountSettingsPage;
