import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    Divider,
    Stack
} from "@mui/material";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import ModelPerformance from "../ModelPerformance";

export default function AboutDialog({

    open,

    onClose

}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="lg"
        >

            <DialogTitle>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1
                    }}
                >

                    <InfoOutlinedIcon
                        color="primary"
                    />

                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        About Mediflow AI
                    </Typography>

                </Box>

            </DialogTitle>

            <DialogContent dividers>

                <Stack spacing={2}>

                    <Typography variant="body1">

                        <strong>Mediflow AI</strong> is an intelligent
                        healthcare supply chain platform that predicts
                        medicine demand, analyzes disease trends,
                        monitors stock availability and provides
                        AI-powered recommendations for hospitals and
                        primary healthcare centers.

                    </Typography>

                    <Divider />

                    {/* <Typography variant="h6">

                        Technology Stack

                    </Typography> */}

                    {/* <Typography variant="body2">

                        • React + Material UI

                        <br />

                        • FastAPI

                        <br />

                        • Python

                        <br />

                        • Machine Learning

                        <br />

                        • Gemini AI

                    </Typography> */}

                    <Divider />

                    <Typography
                        variant="h6"
                    >

                        AI Model Performance

                    </Typography>

                    <ModelPerformance />

                </Stack>

            </DialogContent>

            <DialogActions>

                <Button
                    variant="contained"
                    onClick={onClose}
                >
                    Close
                </Button>

            </DialogActions>

        </Dialog>

    );

}