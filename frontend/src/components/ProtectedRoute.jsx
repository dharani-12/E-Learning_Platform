import React from 'react'

import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth"

import Loader from "../components/Loader";

function ProtectedRoute({ children, allowedRoles = [] }) {

	const {user, token, loading} = useAuth();

	if(loading) {

		return <Loader />;
	};

	if(!user || !token){

		return <Navigate to="/login" replace />;
	};

	if( allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {

		return <Navigate to="/" replace />;
	}

	return children
	
};

export default ProtectedRoute