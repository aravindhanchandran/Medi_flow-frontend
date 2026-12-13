import {
  Card,
  CardContent,
  Typography
} from "@mui/material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from "recharts";

const COLORS = {
  Sunny: "#F9A825",
  Rainy: "#1E88E5",
  Cloudy: "#90A4AE",
  Cold: "#26C6DA"
};

export default function WeatherDistributionChart({ data }) {

  return (

    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 4,
        height: "100%"
      }}
    >

      <CardContent>

        <Typography
          variant="h6"
          fontWeight="bold"
          gutterBottom
        >
          🌦 Weather Distribution
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          Number of days under each weather condition
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="weather" />

            <YAxis />

            <Tooltip
              formatter={(value) => [
                value,
                "Days"
              ]}
            />

            <Bar
              dataKey="days"
              radius={[8,8,0,0]}
              animationDuration={1500}
            >

              {data.map((entry,index)=>(

                <Cell
                  key={index}
                  fill={COLORS[entry.weather]}
                />

              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </CardContent>

    </Card>

  );

}