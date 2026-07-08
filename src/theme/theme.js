import { createTheme } from "@mui/material/styles";

const COLORS = {
    primary: "#1565C0",
    secondary: "#2E7D32",

    success: "#2E7D32",
    warning: "#ED6C02",
    error: "#D32F2F",
    info: "#0288D1",

    background: "#F6F9FC",
    surface: "#FFFFFF",

    text: "#1E293B",
    subtitle: "#64748B",

    border: "#E2E8F0",

    ai: "#E8F5E9",
    analytics: "#EEF6FF"
};

const theme = createTheme({

    shape: {
        borderRadius: 16
    },

    spacing: 8,

    palette: {

        mode: "light",

        primary: {
            main: COLORS.primary
        },

        secondary: {
            main: COLORS.secondary
        },

        success: {
            main: COLORS.success
        },

        warning: {
            main: COLORS.warning
        },

        error: {
            main: COLORS.error
        },

        info: {
            main: COLORS.info
        },

        background: {
            default: COLORS.background,
            paper: COLORS.surface
        },

        text: {
            primary: COLORS.text,
            secondary: COLORS.subtitle
        }

    },

    typography: {

        fontFamily: [
            "Inter",
            "Roboto",
            "Helvetica",
            "Arial",
            "sans-serif"
        ].join(","),

        h1: {

            fontSize: "2.4rem",
            fontWeight: 700,
            color: COLORS.text

        },

        h2: {

            fontSize: "2rem",
            fontWeight: 700,
            color: COLORS.text

        },

        h3: {

            fontSize: "1.6rem",
            fontWeight: 700,
            color: COLORS.text

        },

        h4: {

            fontSize: "1.3rem",
            fontWeight: 600

        },

        h5: {

            fontSize: "1.1rem",
            fontWeight: 600

        },

        h6: {

            fontSize: "1rem",
            fontWeight: 600

        },

        subtitle1: {

            fontSize: "1rem",
            color: COLORS.subtitle,
            fontWeight: 500

        },

        body1: {

            fontSize: "0.95rem"

        },

        body2: {

            fontSize: "0.88rem"

        },

        button: {

            fontWeight: 600,
            textTransform: "none"

        }

    },

    shadows: [

        "none",

        "0 2px 8px rgba(15,23,42,.04)",

        "0 4px 12px rgba(15,23,42,.06)",

        "0 8px 20px rgba(15,23,42,.08)",

        "0 10px 30px rgba(15,23,42,.10)",

        "0 14px 34px rgba(15,23,42,.12)",

        ...Array(19).fill("0 14px 34px rgba(15,23,42,.12)")
    ],

    components: {

        MuiCssBaseline: {

            styleOverrides: {

                body: {

                    backgroundColor: COLORS.background

                }

            }

        },

        MuiContainer: {
    styleOverrides: {
       
    }
},

        MuiPaper: {

            styleOverrides: {

                root: {

                    borderRadius: 16,
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 2px 12px rgba(15,23,42,.06)"

                }

            }

        },

        MuiCard: {

            styleOverrides: {

                root: {

                    borderRadius: 16,

                    border: "1px solid #E2E8F0",

                    boxShadow: "0 2px 12px rgba(15,23,42,.06)",

                    transition: ".25s",

                    "&:hover": {

                        transform: "translateY(-2px)",

                        boxShadow:
                            "0 14px 34px rgba(15,23,42,.12)"

                    }

                }

            }

        },

        MuiButton: {

            defaultProps: {

                disableElevation: true

            },

            styleOverrides: {

                root: {

                    borderRadius: 10,

                    paddingLeft: 20,

                    paddingRight: 20,

                    fontWeight: 600

                }

            }

        },

        MuiChip: {

            styleOverrides: {

                root: {

                    borderRadius: 8,

                    fontWeight: 600

                }

            }

        },

        MuiDivider: {

            styleOverrides: {

                root: {

                    borderColor: "#E2E8F0"

                }

            }

        },

        MuiTableHead: {

            styleOverrides: {

                root: {

                    background: "#F8FAFC"

                }

            }

        },

        MuiDialog: {

            styleOverrides: {

                paper: {

                    borderRadius: 18,

                    padding: 8

                }

            }

        }

    }

});

export default theme;