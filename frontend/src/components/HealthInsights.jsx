import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip,
  Divider
} from "@mui/material";

import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CoronavirusIcon from "@mui/icons-material/Coronavirus";

export default function HealthInsights({ data }) {

  const weatherRiskColor =
    data.risk_level === "High"
      ? "error"
      : data.risk_level === "Medium"
      ? "warning"
      : "success";

  const diseaseRiskColor =
    data.disease_risk === "High"
      ? "error"
      : data.disease_risk === "Medium"
      ? "warning"
      : "success";

  return (

    <Card
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 2,
        border: "1px solid #E2E8F0",
        boxShadow: "0 4px 14px rgba(15,23,42,.06)"
      }}
    >

      <CardContent sx={{ p: 1.5}}>

        <Typography
          variant="h6"
          fontWeight={700}
          mb={3}
        >
         
        </Typography>

        <Grid container spacing={3}>

          {/* WEATHER */}

          <Grid size={{ xs: 12, md: 6 }}>

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                background: "#F8FAFC",
                border: "1px solid #EEF2F7"
              }}
            >

              <Box
                display="flex"
                alignItems="center"
                gap={1}
                mb={2}
              >

                <WbSunnyIcon
                  sx={{
                    color: "#F59E0B"
                  }}
                />

                <Typography
                  fontWeight={700}
                >
                  Weather
                </Typography>

              </Box>

              <Typography variant="body2">
                <b>Condition:</b> {data.weather}
              </Typography>

              <Typography variant="body2">
                <b>Temperature:</b> {data.temperature} °C
              </Typography>

              <Typography variant="body2">
                <b>Humidity:</b> {data.humidity} %
              </Typography>

              <Chip
                label={data.risk_level}
                color={weatherRiskColor}
                size="small"
                sx={{
                  mt: 2,
                  fontWeight: 600
                }}
              />

            </Box>

          </Grid>

          {/* DISEASE */}

          <Grid size={{ xs: 12, md: 6 }}>

            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                background: "#F8FAFC",
                border: "1px solid #EEF2F7"
              }}
            >

              <Box
                display="flex"
                alignItems="center"
                gap={1}
                mb={2}
              >

                <CoronavirusIcon
                  sx={{
                    color: "#EF4444"
                  }}
                />

                <Typography
                  fontWeight={700}
                >
                  Disease
                </Typography>

              </Box>

              <Typography variant="body2">
                <b>Trend:</b> {data.disease_trend}
              </Typography>

              <Typography variant="body2">
                <b>Cases:</b> {data.disease_cases}
              </Typography>

              <Typography variant="body2">
                <b>Patients:</b> {data.patients}
              </Typography>

              <Chip
                label={data.disease_risk}
                color={diseaseRiskColor}
                size="small"
                sx={{
                  mt: 2,
                  fontWeight: 400
                }}
              />

            </Box>

          </Grid>

        </Grid>

      </CardContent>

    </Card>

  );

}