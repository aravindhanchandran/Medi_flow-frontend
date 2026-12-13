import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
  Chip,
  Divider,
  Stack
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CloseIcon from "@mui/icons-material/Close";

export default function GeminiDialog({

    open,

    onClose,

    data

}) {

    if (!data) return null;

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 4,
                    overflow: "hidden"
                }
            }}
        >

            {/* =======================
               HEADER
            ======================= */}

            <DialogTitle
                sx={{
                    background:
                        "linear-gradient(135deg,#E8F5E9,#F7FFF8)",
                    borderBottom: "1px solid #E5E7EB",
                    py: 3
                }}
            >

                <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                >

                    <Box
                        sx={{
                            width: 58,
                            height: 58,
                            borderRadius: "50%",
                            background: "#2E7D32",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center"
                        }}
                    >

                        <SmartToyIcon
                            sx={{
                                color: "#fff",
                                fontSize: 34
                            }}
                        />

                    </Box>

                    <Box flex={1}>

                        <Typography
                            variant="h5"
                            fontWeight={700}
                        >
                            Gemini AI Recommendation
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Intelligent Healthcare Supply Chain Assistant
                        </Typography>

                    </Box>

                    <Chip
                        icon={<AutoAwesomeIcon />}
                        label="Powered by Gemini AI"
                        color="success"
                        sx={{
                            fontWeight: 600
                        }}
                    />

                </Stack>

            </DialogTitle>

            {/* =======================
               CONTENT
            ======================= */}

            <DialogContent
                sx={{
                    p: 4
                }}
            >

                <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                >
                    COMPLETE AI ANALYSIS
                </Typography>

                <Divider sx={{ mb: 3 }} />

                <Box
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        background: "#F8FAFC",
                        borderLeft: "6px solid #2E7D32"
                    }}
                >

                    <Typography
                        sx={{
                            whiteSpace: "pre-line",
                            lineHeight: 2,
                            fontSize: 16,
                            color: "#374151"
                        }}
                    >
                        {data.ai_recommendation}
                    </Typography>

                </Box>

                <Box
                    sx={{
                        mt: 4,
                        p: 3,
                        borderRadius: 3,
                        background: "#FFF8E1"
                    }}
                >

                    <Typography
                        fontWeight={700}
                        gutterBottom
                    >
                        Executive Summary
                    </Typography>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        This recommendation is generated using patient
                        trends, medicine demand forecasting, disease
                        patterns and environmental conditions to help
                        Primary Health Centres optimize medicine
                        availability and reduce stock shortages.
                    </Typography>

                </Box>

            </DialogContent>

            {/* =======================
               FOOTER
            ======================= */}

            <DialogActions
                sx={{
                    px: 3,
                    py: 2,
                    borderTop: "1px solid #E5E7EB"
                }}
            >

                <Button
                    variant="contained"
                    color="success"
                    startIcon={<CloseIcon />}
                    onClick={onClose}
                    sx={{
                        textTransform: "none",
                        borderRadius: 2
                    }}
                >
                    Close Recommendation
                </Button>

            </DialogActions>

        </Dialog>

    );

}