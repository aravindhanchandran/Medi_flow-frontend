import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Divider
} from "@mui/material";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";

export default function RedistributionTable({ data }) {

  const plan = data.redistribution_plan || [];

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        mb: 4
      }}
    >
      <CardContent>
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          <LocalShippingIcon
            sx={{ mr: 1, verticalAlign: "middle" }}
          />
          Redistribution Plan
        </Typography>
        <Divider sx={{ mb: 3 }} />
        {plan.length === 0 ? (
          <Typography color="text.secondary">
            No redistribution required.
          </Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>Source PHC</b>
                </TableCell>
                <TableCell>
                  <b>Medicine</b>
                </TableCell>
                <TableCell align="center">
                  <b>Transfer Units</b>
                </TableCell>
                <TableCell align="center">
                  <b>Status</b>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {plan.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    {item.phc}
                  </TableCell>
                  <TableCell>
                    {data.disease === "Normal"
                      ? "Paracetamol"
                      : data.disease}
                  </TableCell>
                  <TableCell align="center">
                    {Math.round(item.transfer_units)}
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label="Recommended"
                      color="success"
                    />
                  </TableCell>
                </TableRow>

              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );

}