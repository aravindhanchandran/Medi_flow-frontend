import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";
export default function ExpiryAlerts({ data }) {

  const alerts = data.expiry_alerts || [];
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
          <WarningAmberIcon
            color="warning"
            sx={{ mr: 1, verticalAlign: "middle" }}
          />

          Medicine Expiry Alerts
        </Typography>
        <Divider sx={{ mb: 2 }} />
        {alerts.length === 0 ? (

          <Typography color="text.secondary">
            No medicines are nearing expiry.
          </Typography>

        ) : (

          <List>
            {alerts.map((item, index) => (

              <ListItem
                key={index}
                divider
              >

                <ListItemText
                  primary={item.medicine}
                  secondary={`Expires in ${item.days_left} days | Stock : ${item.stock}`}
                />

                <Chip
                  label="Near Expiry"
                  color="warning"
                />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}