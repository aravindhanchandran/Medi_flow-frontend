import {
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Divider
} from "@mui/material";

import PsychologyIcon from "@mui/icons-material/Psychology";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function ModelPerformance() {

  const metrics = {
    algorithm: "Random Forest",
    dataset: "9,900 Records",
    mae: "2.65",
    rmse: "3.79",
    r2: "97.8%"
  };

  return (

    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 4,
        mb: 4,
        background: "linear-gradient(135deg,#F8FFF8,#FFFFFF)"
      }}
    >

      <CardContent>

        <Typography
          variant="h5"
          fontWeight="bold"
          color="#2E7D32"
          gutterBottom
        >
          <PsychologyIcon sx={{ mr: 1, verticalAlign: "middle" }} />
          AI Model Performance
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={2}>

          <Grid size={{ xs: 6 }}>
            <Typography fontWeight="bold">Algorithm</Typography>
            <Chip label={metrics.algorithm} color="success" />
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Typography fontWeight="bold">Dataset</Typography>
            <Chip label={metrics.dataset} color="primary" />
          </Grid>

          <Grid size={{ xs: 4 }}>
            <Typography variant="h4" color="success.main">
              {metrics.mae}
            </Typography>
            <Typography>MAE</Typography>
          </Grid>

          <Grid size={{ xs: 4 }}>
            <Typography variant="h4" color="primary">
              {metrics.rmse}
            </Typography>
            <Typography>RMSE</Typography>
          </Grid>

          <Grid size={{ xs: 4 }}>
            <Typography variant="h4" color="error">
              {metrics.r2}
            </Typography>
            <Typography>R² Score</Typography>
          </Grid>

        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>

          <TrendingUpIcon
            sx={{
              mr: 1,
              verticalAlign: "middle",
              color: "#2E7D32"
            }}
          />

          Top Prediction Factors

        </Typography>

        <Chip label="Medicine" color="success" sx={{ mr: 1 }} />
        <Chip label="Patients" color="success" sx={{ mr: 1 }} />
        <Chip label="Humidity" color="success" />

      </CardContent>

    </Card>

  );

}