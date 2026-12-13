import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip
} from "@mui/material";

import MedicationIcon from "@mui/icons-material/Medication";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts";

const COLORS = [
  "#1565C0",
  "#2E7D32",
  "#43A047",
  "#66BB6A",
  "#81C784",
  "#90CAF9"
];

export default function MedicineUsageChart({ data }) {

  return (

    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid #E2E8F0",
        boxShadow: "0 4px 14px rgba(15,23,42,.06)"
      }}
    >

      <CardContent sx={{ p: 3 }}>

        {/* Header */}

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >

          <Box
            display="flex"
            alignItems="center"
            gap={1.5}
          >

            <MedicationIcon
              sx={{
                color: "#1565C0",
                fontSize: 28
              }}
            />

            <Box>

              <Typography
                variant="h6"
                fontWeight={700}
              >
                Medicine Usage
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Total consumption (2022–2026)
              </Typography>

            </Box>

          </Box>

          <Chip
            label={`${data.length} Medicines`}
            color="primary"
            size="small"
            sx={{
              fontWeight: 600
            }}
          />

        </Box>

        {/* Chart */}

        <ResponsiveContainer
          width="100%"
          height={220}
        >

          <BarChart data={data}>

            <CartesianGrid
              stroke="#E5E7EB"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="medicine"
              tick={{
                fontSize: 11
              }}
            />

            <YAxis
              tickFormatter={(value) =>
                `${(value / 1000).toFixed(0)}K`
              }
              tick={{
                fontSize: 11
              }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #E5E7EB",
                boxShadow: "0 4px 14px rgba(15,23,42,.10)"
              }}
              formatter={(value) => [
                value.toLocaleString(),
                "Units Used"
              ]}
            />

            <Bar
              dataKey="quantity"
              radius={[8, 8, 0, 0]}
              animationDuration={1200}
            >

              {data.map((entry, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />

              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </CardContent>

    </Card>

  );

}