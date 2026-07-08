import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    Chip,
    Stack
} from "@mui/material";

import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CircleIcon from "@mui/icons-material/Circle";

export default function Header({

    onWarningClick,

    onAboutClick

}) {

    return (

        <AppBar
    position="static"
    elevation={0}
    color="transparent"
    sx={{
        width: "100%",
        background: "#fff",
        borderRadius: 4,
        border: "1px solid #E2E8F0"
    }}
>
            <Toolbar
              

                sx={{

                    py: 1.5,
                    

                    display: "flex",

                    justifyContent: "space-between",

                    flexWrap: "wrap",

                    gap: 2

                }}
                

            >

                {/* Left */}

                <Stack

                    direction="row"

                    spacing={2}

                    alignItems="center"

                >

                    <Box

                        sx={{

                            width: 60,

                            height: 60,

                            borderRadius: 3,

                            background:

                                "linear-gradient(135deg,#1565C0,#42A5F5)",

                            display: "flex",

                            alignItems: "center",

                            justifyContent: "center"

                        }}

                    >

                        <MedicalServicesRoundedIcon

                            sx={{

                                color: "#fff",

                                fontSize: 34

                            }}

                        />

                    </Box>

                    <Box>

                        <Typography

                            variant="h4"

                            sx={{

                                fontWeight: 700

                            }}

                        >

                            MEDIFLOW AI

                        </Typography>

                        <Typography

                            variant="body2"

                            color="text.secondary"

                        >

                            Intelligent Healthcare Supply Chain Platform

                        </Typography>

                    </Box>

                </Stack>

                {/* Right */}

                <Stack

                    direction="row"

                    spacing={2}

                    alignItems="center"

                    flexWrap="wrap"

                >

                    {/* <Chip

                        icon={

                            <CircleIcon

                                sx={{

                                    fontSize: 12,

                                    color: "#4CAF50 !important"

                                }}

                            />

                        }

                        label="System Healthy"

                        color="success"

                        variant="outlined"

                    /> */}

                    <Button

                        variant="contained"

                        color="warning"

                        startIcon={<WarningAmberRoundedIcon />}

                        onClick={onWarningClick}

                        sx={{

                            borderRadius: 3

                        }}

                    >

                        Warnings

                    </Button>

                    <Button

                        variant="outlined"

                        color="primary"

                        startIcon={<InfoOutlinedIcon />}

                        onClick={onAboutClick}

                        sx={{

                            borderRadius: 3

                        }}

                    >

                        About Us

                    </Button>

                </Stack>

            </Toolbar>

        </AppBar>

    );

}