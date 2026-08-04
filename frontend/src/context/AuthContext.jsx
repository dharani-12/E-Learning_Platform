import React, { createContext, useEffect, useState } from 'react'

export const AuthContext = createContext();

function AuthProvider({ children }) {

	const [user, setUser] = useState(null);

	const [token, setToken] = useState( localStorage.getItem("token") || null );

	const [loading, setLoading] = useState(true);

	useEffect(()=>{

		const storedUser = localStorage.getItem("user");

		if(storedUser){

			setUser(JSON.parse(storedUser));
		}

		setLoading(false);
	}, []);

	const login = (userData, tokenData)=>{

		localStorage.setItem("user", JSON.stringify(userData));
		localStorage.setItem("token", tokenData);

		setUser(userData);
		setToken(tokenData);
	};

	const logout = ()=>{

		localStorage.removeItem("user");
		localStorage.removeItem("token");

		setUser(null);
		setToken(null);
	};

	return (

		<AuthContext.Provider 

			value={{
				user,
				loading,
				token,
				login,
				logout,
				isAuthenticated: !!token
			}}
		>

			{children}

		</AuthContext.Provider>
	)
  
};

export default AuthProvider;