import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import MedicationIcon from "@mui/icons-material/Medication";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export default function SummaryCards({ data }) {

  const statusColor =
    data.status === "SAFE"
      ? "success"
      : data.status === "LOW STOCK"
      ? "warning"
      : "error";

  const cards = [
    {
      title: "Patients",
      value: data.patients,
      subtitle: "Today's Visits",
      icon: <PeopleIcon />,
      color: "#1565C0",
      bg: "#E3F2FD"
    },
    {
      title: "Current Stock",
      value: `${data.current_stock}`,
      subtitle: "Medicine Units",
      icon: <MedicationIcon />,
      color: "#2E7D32",
      bg: "#E8F5E9"
    },
    {
      title: "Predicted Demand",
      value: `${Math.round(data.predicted_demand)}`,
      subtitle: "Expected Units",
      icon: <TrendingUpIcon />,
      color: "#EF6C00",
      bg: "#FFF3E0"
    },
    {
      title: "System Status",
      value: data.status,
      subtitle: "Forecast Result",
      icon: <WarningAmberIcon />,
      color:
        data.status === "SAFE"
          ? "#2E7D32"
          : data.status === "LOW STOCK"
          ? "#F57C00"
          : "#D32F2F",
      bg:
        data.status === "SAFE"
          ? "#E8F5E9"
          : data.status === "LOW STOCK"
          ? "#FFF8E1"
          : "#FDECEA"
    }
  ];

  return (

    <Grid
      container
      spacing={2}
      sx={{ mb: 3 }}
    >

      {cards.map((card) => (

        <Grid
          size={{ xs: 12, sm: 6, md: 3 }}
          key={card.title}
        >

          <Card
            elevation={0}
            sx={{
              height: 150,
              borderRadius: 3,
              border: "1px solid #E2E8F0",
              borderTop: `4px solid ${card.color}`,
              boxShadow: "0 4px 14px rgba(15,23,42,.06)",
              transition: "0.25s",

              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 10px 24px rgba(15,23,42,.12)"
              }
            }}
          >

            <CardContent
              sx={{
                p: 2.2,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="flex-start"
              >

                <Box>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#64748B",
                      fontWeight: 600
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.8,
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#1E293B",
                      lineHeight: 1
                    }}
                  >
                    {card.value}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color: "#64748B"
                    }}
                  >
                    {card.subtitle}
                  </Typography>

                </Box>

                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    background: card.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >

                  <Box
                    sx={{
                      color: card.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",

                      "& svg": {
                        fontSize: 24
                      }
                    }}
                  >
                    {card.icon}
                  </Box>

                </Box>

              </Box>

              {card.title === "System Status" && (

                <Chip
                  label={data.status}
                  color={statusColor}
                  size="small"
                  sx={{
                    mt: 1.5,
                    width: "fit-content",
                    height: 24,
                    fontWeight: 600,
                    borderRadius: 2
                  }}
                />

              )}

            </CardContent>

          </Card>

        </Grid>

      ))}

    </Grid>

  );

}