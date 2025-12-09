import './App.css';
import Template from './Template.jsx';
import { useRoutes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { publicRoutes, privateRoutes } from './routes/index.jsx';

const App = () => {
	const { user } = useSelector((state) => state.auth);
	const routes = useRoutes(user ? privateRoutes : publicRoutes);

	return <Template>{routes}</Template>;
};

export default App;
