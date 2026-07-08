import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box
} from "@mui/material";

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

import ExpiryAlerts from "../ExpiryAlerts";

export default function WarningDialog({
    open,
    onClose,
    forecast
}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
        >

            <DialogTitle>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1
                    }}
                >

                    <WarningAmberRoundedIcon
                        color="warning"
                    />

                    <Typography
                        variant="h6"
                        fontWeight={700}
                    >
                        Medicine Alerts
                    </Typography>

                </Box>

            </DialogTitle>

            <DialogContent dividers>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3 }}
                >
                    Medicines requiring immediate attention.
                </Typography>

                <ExpiryAlerts
                    data={forecast}
                />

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