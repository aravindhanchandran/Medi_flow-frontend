import { Box, Typography } from "@mui/material";
export default function Footer() {

    return (
        <Box
            sx={{
                mt: 5,
                py: 3,
                textAlign: "center",
                borderTop: "1px solid #E0E0E0"
            }}
        >
            <Typography
                variant="body2"
                color="text.secondary"
            >
                © 2026 Mediflow AI
            </Typography>

            <Typography
                variant="caption"
                color="text.secondary"
            >
                Intelligent Healthcare Supply Chain Platform
            </Typography>
        </Box>
    );
}