import {
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography
} from "@mui/material";

export default function AnalyticsFilters({

    year,
    setYear,

    medicine,
    setMedicine

}) {

    return (

        <Card
            sx={{
                mb:4,
                borderRadius:3,
                boxShadow:3
            }}
        >

            <CardContent>

                <Typography
                    variant="h6"
                    fontWeight="bold"
                    mb={3}
                >
                    📊 Analytics Filters
                </Typography>

                <Grid container spacing={3}>

                    <Grid size={{xs:12, md:6}}>

                        <FormControl fullWidth>

                            <InputLabel>Year</InputLabel>

                            <Select
                                value={year}
                                label="Year"
                                onChange={(e)=>setYear(e.target.value)}
                            >

                                <MenuItem value="All">All</MenuItem>
                                <MenuItem value="2022">2022</MenuItem>
                                <MenuItem value="2023">2023</MenuItem>
                                <MenuItem value="2024">2024</MenuItem>
                                <MenuItem value="2025">2025</MenuItem>
                                <MenuItem value="2026">2026</MenuItem>

                            </Select>

                        </FormControl>

                    </Grid>

                    <Grid size={{xs:12, md:6}}>

                        <FormControl fullWidth>

                            <InputLabel>Medicine</InputLabel>

                            <Select
                                value={medicine}
                                label="Medicine"
                                onChange={(e)=>setMedicine(e.target.value)}
                            >

                                <MenuItem value="All">All</MenuItem>
                                <MenuItem value="Paracetamol">Paracetamol</MenuItem>
                                <MenuItem value="ORS">ORS</MenuItem>
                                <MenuItem value="Amoxicillin">Amoxicillin</MenuItem>
                                <MenuItem value="Azithromycin">Azithromycin</MenuItem>
                                <MenuItem value="Cetirizine">Cetirizine</MenuItem>
                                <MenuItem value="Insulin">Insulin</MenuItem>

                            </Select>

                        </FormControl>

                    </Grid>

                </Grid>

            </CardContent>

        </Card>

    );

}