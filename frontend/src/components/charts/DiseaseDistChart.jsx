import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip
} from "@mui/material";

import CoronavirusIcon from "@mui/icons-material/Coronavirus";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

const COLORS = [
  "#1565C0",
  "#2E7D32",
  "#66BB6A",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6"
];

export default function DiseaseDistributionChart({ data }) {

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

            <CoronavirusIcon
              sx={{
                color: "#EF4444",
                fontSize: 28
              }}
            />

            <Box>

              <Typography
                variant="h6"
                fontWeight={700}
              >
                Disease Distribution
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Disease cases (2022–2026)
              </Typography>

            </Box>

          </Box>

          <Chip
            label={`${data.length} Diseases`}
            color="error"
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

          <PieChart>

            <Pie
              data={data}
              dataKey="cases"
              nameKey="disease"
              innerRadius={45}
              outerRadius={75}
              paddingAngle={3}
            >

              {data.map((entry, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />

              ))}

            </Pie>

            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: "1px solid #E5E7EB",
                boxShadow: "0 4px 14px rgba(15,23,42,.10)"
              }}
              formatter={(value) => [
                value.toLocaleString(),
                "Cases"
              ]}
            />

            <Legend
              verticalAlign="bottom"
              height={24}
              iconType="circle"
              wrapperStyle={{
                fontSize: 11
              }}
            />

          </PieChart>

        </ResponsiveContainer>

      </CardContent>

    </Card>

  );

}