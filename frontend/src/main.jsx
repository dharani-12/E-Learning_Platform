import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";


import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import './index.css'
import App from './App.jsx'

const theme = createTheme();

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>

		<ThemeProvider theme={theme}>

			<CssBaseline>

				<BrowserRouter>

					<App/>

				</BrowserRouter>

			</CssBaseline>

		</ThemeProvider>

	</React.StrictMode>
  	
);
