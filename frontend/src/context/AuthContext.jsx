import { createContext, useContext, useMemo, useState } from 'react';
import { deleteAccount as deleteAccountService, login as loginService, logout as logoutService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
	const [token, setToken] = useState(() => localStorage.getItem('token'));
	const [user, setUser] = useState(() => {
		const storedUser = localStorage.getItem('user');
		return storedUser ? JSON.parse(storedUser) : null;
	});

	const login = async (email, password) => {
		const data = await loginService(email, password);
		setToken(data.token || null);
		setUser(data.user || null);
		return data;
	};

	const logout = () => {
		logoutService();
		setToken(null);
		setUser(null);
	};

	const deleteAccount = async () => {
		const data = await deleteAccountService();
		setToken(null);
		setUser(null);
		return data;
	};

	const value = useMemo(
		() => ({ token, user, login, logout, deleteAccount }),
		[token, user]
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be used within AuthProvider');
	}
	return context;
};
