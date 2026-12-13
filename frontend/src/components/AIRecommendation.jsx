import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";

export default function AIRecommendation({ data, onOpen }) {

  const preview =
    data.ai_recommendation.length > 180
      ? data.ai_recommendation.substring(0, 180) + "..."
      : data.ai_recommendation;

  return (

    <Card
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 4,
        border: "2px solid #34A853",
        background:
          "linear-gradient(135deg,#F8FFF8 0%,#FFFFFF 100%)",
        boxShadow: "0 8px 24px rgba(52,168,83,.12)"
      }}
    >

      <CardContent sx={{ p: 3 }}>

        {/* Header */}

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >

          <Box
            display="flex"
            alignItems="center"
            gap={2}
          >

            <Box
              sx={{
                width: 58,
                height: 58,
                borderRadius: "50%",
                background: "#E8F5E9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <SmartToyIcon
                sx={{
                  color: "#2E7D32",
                  fontSize: 34
                }}
              />
            </Box>

            <Box>

              <Typography
                variant="h6"
                fontWeight={700}
              >
                Gemini AI Recommendation
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                AI-powered operational guidance
              </Typography>

            </Box>

          </Box>

          <Chip
            label="Powered by Gemini AI"
            color="success"
            sx={{
              fontWeight: 600
            }}
          />

        </Box>

        {/* Preview */}

        <Box
          sx={{
            p: 2.5,
            borderRadius: 3,
            background: "#F4FBF4",
            borderLeft: "5px solid #2E7D32"
          }}
        >

          <Typography
            sx={{
              fontSize: 15,
              lineHeight: 1.8,
              color: "#374151"
            }}
          >
            {preview}
          </Typography>

        </Box>

        {/* Footer */}

        <Box
          mt={3}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Click below to view the complete AI recommendation
          </Typography>

          <Button
            variant="contained"
            color="success"
            endIcon={<OpenInFullIcon />}
            onClick={onOpen}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600
            }}
          >
            View Full Recommendation
          </Button>

        </Box>

      </CardContent>

    </Card>

  );

}