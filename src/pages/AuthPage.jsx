import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../store/actions/authActions';
import styles from './AuthPage.module.css';

const AuthPage = () => {
	const [isLogin, setIsLogin] = useState(true);
	const [form, setForm] = useState({
		email: '',
		password: '',
	});
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { user, loading, error } = useSelector((state) => state.auth);

	useEffect(() => {
		if (user) {
			navigate('/projects'); // Redirect to /projects after successful login
		}
	}, [user, navigate]);

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (isLogin) {
			dispatch(login(form.email, form.password));
		} else {
			dispatch(register(form.email, form.password));
		}
	};

	return (
		<div className={styles.authContainer}>
			<form onSubmit={handleSubmit} className={styles.authForm}>
				<h1>{isLogin ? 'Login' : 'Register'}</h1>
				<div className={styles.formGroup}>
					<label htmlFor="email">Email</label>
					<input
						type={isLogin ? 'text' : 'email'} // Dynamically change type based on isLogin
						name="email"
						id="email"
						value={form.email}
						onChange={handleChange}
						required
					/>
				</div>
				<div className={styles.formGroup}>
					<label htmlFor="password">Password</label>
					<input
						type="password"
						name="password"
						id="password"
						value={form.password}
						onChange={handleChange}
						required
					/>
				</div>
				<button type="submit" disabled={loading} className={styles.submitButton}>
					{loading ? 'Loading...' : isLogin ? 'Login' : 'Register'}
				</button>
				{error && <p className={styles.error}>{error}</p>}
				<button
					type="button"
					onClick={() => setIsLogin(!isLogin)}
					className={styles.toggleButton}
				>
					{isLogin ? 'Need an account? Register' : 'Have an account? Login'}
				</button>
			</form>
		</div>
	);
};

export default AuthPage;
