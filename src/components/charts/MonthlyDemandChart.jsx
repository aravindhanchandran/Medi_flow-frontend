import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip
} from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

export default function MonthlyDemandChart({ data }) {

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

            <TrendingUpIcon
              sx={{
                color: "#2E7D32",
                fontSize: 28
              }}
            />

            <Box>

              <Typography
                variant="h6"
                fontWeight={700}
              >
                Monthly Demand Trend
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Medicine consumption (2022–2026)
              </Typography>

            </Box>

          </Box>

          <Chip
            label="Live Data"
            color="success"
            size="small"
            sx={{
              fontWeight: 600
            }}
          />

        </Box>

        {/* Chart */}

        <ResponsiveContainer
          width="100%"
          height={240}
        >

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="colorDemand"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="5%"
                  stopColor="#34A853"
                  stopOpacity={0.75}
                />

                <stop
                  offset="95%"
                  stopColor="#34A853"
                  stopOpacity={0.05}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="#E5E7EB"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickFormatter={(value) => value.substring(0, 4)}
              interval={11}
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

            <Area
              type="monotone"
              dataKey="quantity"
              stroke="#2E7D32"
              strokeWidth={3}
              fill="url(#colorDemand)"
              fillOpacity={1}
              animationDuration={1200}
              activeDot={{
                r: 5
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </CardContent>

    </Card>

  );

}