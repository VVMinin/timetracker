import { Navigate } from 'react-router-dom';
import AuthPage from '../pages/AuthPage';
import HomePage from '../pages/HomePage';
import ProjectsPage from '../pages/ProjectsPage';
import ProjectFormPage from '../pages/ProjectFormPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import AccountSettingsPage from '../pages/AccountSettingsPage';
import AdminPage from '../pages/AdminPage'; // Import AdminPage
import PrivateRoute from './PrivateRoute';

export const publicRoutes = [
	{
		path: '/auth',
		element: <AuthPage />,
	},
	{
		path: '*',
		element: <Navigate to="/auth" replace />,
	},
];

export const privateRoutes = [
	{
		path: '/',
		element: <PrivateRoute />,
		children: [
			{
				path: '/',
				element: <Navigate to="/projects" replace />, // Changed from /home to /projects
			},
			{
				path: '/home',
				element: <HomePage />,
			},
			{
				path: '/projects',
				element: <ProjectsPage />,
			},
			{
				path: '/projects/new',
				element: <ProjectFormPage />,
			},
			{
				path: '/projects/:id/edit',
				element: <ProjectFormPage />,
			},
			{
				path: '/analytics',
				element: <AnalyticsPage />,
			},
			{
				path: '/settings',
				element: <AccountSettingsPage />,
			},
			{
				path: '/admin',
				element: <PrivateRoute requiredRole="admin" />, // Protect admin route
				children: [
					{
						path: '',
						element: <AdminPage />,
					},
				],
			},
		],
	},
];
