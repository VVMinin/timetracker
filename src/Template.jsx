import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'; // Import useDispatch
import { logout } from './store/actions/authActions'; // Import logout action
import useDarkMode from './hooks/useDarkMode';
import Loader from './components/Loader';
import './index.css'; // Assuming this contains base styles and potentially dark mode styles

const Template = ({ children }) => {
	const [isDarkMode, toggleDarkMode] = useDarkMode();
	const { user, loading: authLoading } = useSelector((state) => state.auth);
	const { loading: projectsLoading } = useSelector((state) => state.projects);
	const { loading: timeEntriesLoading } = useSelector(
		(state) => state.timeEntries,
	);
	const dispatch = useDispatch(); // Initialize useDispatch

	const isLoading = authLoading || projectsLoading || timeEntriesLoading;

	const handleLogout = () => {
		dispatch(logout());
	};

	return (
		<div>
			<header>
				<button onClick={toggleDarkMode}>
					{isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
				</button>
				{user && (
					<>
						<span className="welcomeMessage">
							Добро пожаловать, {user.email}!
						</span>
						<nav>
							<NavLink to="/home">Home</NavLink>
							<NavLink to="/projects">Projects</NavLink>
							<NavLink to="/analytics">Analytics</NavLink>
							<NavLink to="/settings">Settings</NavLink>
							{user.role === 'admin' && (
								<NavLink to="/admin">Admin Panel</NavLink>
							)}
							<button onClick={handleLogout} className="logoutButton">
								Logout
							</button>
						</nav>
					</>
				)}
			</header>
			<main>{children}</main>
			{isLoading && <Loader />}
		</div>
	);
};

export default Template;
