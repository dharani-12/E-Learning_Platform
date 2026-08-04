// src/theme/components.js

const components = {

    MuiButton: {

        defaultProps: {
            disableElevation: true,
        },

        styleOverrides: {

            root: {
                borderRadius: 12,
                padding: "10px 22px",
                fontWeight: 600,
            },

        },

    },

    MuiCard: {

        styleOverrides: {

            root: {
                borderRadius: 16,
                overflow: "hidden",
            },

        },

    },

    MuiPaper: {

        styleOverrides: {

            root: {
                borderRadius: 16,
            },

        },

    },

    MuiTextField: {

        defaultProps: {
            variant: "outlined",
            fullWidth: true,
            margin: "normal",
        },

    },

    MuiOutlinedInput: {

        styleOverrides: {

            root: {
                borderRadius: 12,
            },

        },

    },

    MuiChip: {

        styleOverrides: {

            root: {
                borderRadius: 8,
                fontWeight: 600,
            },

        },

    },

};

export default components;