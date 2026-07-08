import {
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Box
} from "@mui/material";

import MedicationIcon from "@mui/icons-material/Medication";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export default function ForecastCard({ data }) {

  const statusColor =
    data.status === "SAFE"
      ? "success"
      : data.status === "LOW STOCK"
      ? "warning"
      : "error";

  const items = [
    {
      title: "Medicine",
      value: "Paracetamol",
      icon: <MedicationIcon />,
      color: "#1565C0",
      bg: "#E3F2FD"
    },
    {
      title: "Current Stock",
      value: `${data.current_stock} Units`,
      icon: <Inventory2Icon />,
      color: "#2E7D32",
      bg: "#E8F5E9"
    },
    {
      title: "Predicted Demand",
      value: `${Math.round(data.predicted_demand)} Units`,
      icon: <TrendingUpIcon />,
      color: "#EF6C00",
      bg: "#FFF3E0"
    },
    {
      title: "Remaining Stock",
      value: `${Math.round(data.remaining_stock)} Units`,
      icon: <WarningAmberIcon />,
      color: "#D32F2F",
      bg: "#FDECEA"
    }
  ];

  return (

    <Card
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 3,
        border: "1px solid #E2E8F0",
        boxShadow: "0 4px 14px rgba(15,23,42,.06)"
      }}
    >

      <CardContent sx={{ p: 3 }}>

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >

          <Typography
            variant="h6"
            fontWeight={700}
          >
            Medicine Forecast
          </Typography>

          <Chip
            label={data.status}
            color={statusColor}
            sx={{
              fontWeight: 600
            }}
          />

        </Box>

        <Grid
          container
          spacing={2}
        >

          {items.map((item) => (

            <Grid
              size={{ xs: 12, sm: 6 }}
              key={item.title}
            >

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  p: 2,
                  borderRadius: 3,
                  background: "#F8FAFC",
                  border: "1px solid #EEF2F7"
                }}
              >

                <Box
                  sx={{
                    width: 46,
                    height: 46,
                    borderRadius: 2,
                    background: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    "& svg": {
                      color: item.color,
                      fontSize: 24
                    }
                  }}
                >
                  {item.icon}
                </Box>

                <Box>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 18,
                      color: "#1E293B"
                    }}
                  >
                    {item.value}
                  </Typography>

                </Box>

              </Box>

            </Grid>

          ))}

        </Grid>

        <Box
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 2,
            background: "#F8FAFC",
            borderLeft: "4px solid #1565C0"
          }}
        >

          <Typography
            variant="subtitle2"
            fontWeight={700}
            gutterBottom
          >
            Recommended Action
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            {data.action}
          </Typography>

        </Box>

      </CardContent>

    </Card>

  );

}