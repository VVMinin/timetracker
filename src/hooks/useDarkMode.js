import { useState, useEffect } from 'react';

const useDarkMode = () => {
	const [isDarkMode, setIsDarkMode] = useState(() => {
		const savedMode = localStorage.getItem('darkMode');
		if (savedMode) {
			return JSON.parse(savedMode);
		}
		return (
			window.matchMedia &&
			window.matchMedia('(prefers-color-scheme: dark)').matches
		);
	});

	useEffect(() => {
		const root = document.documentElement;
		if (isDarkMode) {
			root.classList.add('dark');
		} else {
			root.classList.remove('dark');
		}
		localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
	}, [isDarkMode]);

	const toggleDarkMode = () => {
		setIsDarkMode((prevMode) => !prevMode);
	};

	return [isDarkMode, toggleDarkMode];
};

export default useDarkMode;
