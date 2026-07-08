import { useEffect, useState } from "react";

import {
    Container,
    Box,
    CircularProgress,
    Typography,
    Grid,
    Paper
} from "@mui/material";

import api from "../services/api";

import Header from "../components/Header";
import SummaryCards from "../components/SummaryCards";
import AnalyticsFilters from "../components/AnalyticsFilters";
import HealthInsights from "../components/HealthInsights";
import ForecastCard from "../components/ForecastCard";

import MonthlyDemandChart from "../components/charts/MonthlyDemandChart";
import MedicineUsageChart from "../components/charts/MedicineUsageChart";
import DiseaseDistributionChart from "../components/charts/DiseaseDistChart";

import RedistributionTable from "../components/RedistributionTable";

import AIRecommendation from "../components/AIRecommendation";

import Footer from "../components/Footer";

import WarningDialog from "../components/dialogs/WarningDialog";
import AboutDialog from "../components/dialogs/AboutDialog";
import GeminiDialog from "../components/dialogs/GeminiDialog";

export default function Dashboard() {

    /* ------------------------- */

    /* Dialog State */

    /* ------------------------- */

    const [warningOpen, setWarningOpen] = useState(false);

    const [aboutOpen, setAboutOpen] = useState(false);

    const [geminiOpen, setGeminiOpen] = useState(false);

    /* ------------------------- */

    /* Dashboard Data */

    /* ------------------------- */

    const [forecast, setForecast] = useState(null);

    const [monthlyDemand, setMonthlyDemand] = useState([]);

    const [medicineUsage, setMedicineUsage] = useState([]);

    const [diseaseData, setDiseaseData] = useState([]);

    const [weatherData, setWeatherData] = useState([]);

    /* ------------------------- */

    /* Filters */

    /* ------------------------- */

    const [year, setYear] = useState("All");

    const [medicine, setMedicine] = useState("All");
    

    /* ------------------------- */

    /* API Calls */

    /* ------------------------- */

    useEffect(() => {

        api.get("/forecast")
            .then((res) => {

                setForecast(res.data);

            })
            .catch(console.error);

        api.get("/analytics/monthly-demand", {

            params: {

                year,

                medicine

            }

        })

            .then((res) => {

                setMonthlyDemand(res.data);

            })

            .catch(console.error);

        api.get("/analytics/medicine-usage")

            .then((res) => {

                setMedicineUsage(res.data);

            })

            .catch(console.error);

        api.get("/analytics/disease")

            .then((res) => {

                setDiseaseData(res.data);

            })

            .catch(console.error);

        api.get("/analytics/weather")

            .then((res) => {

                setWeatherData(res.data);

            })

            .catch(console.error);

    }, [year, medicine]);

    /* ------------------------- */

    /* Loading Screen */

    /* ------------------------- */

    if (!forecast) {

        return (

            <Box

                sx={{

                    height: "100vh",

                    display: "flex",

                    flexDirection: "column",

                    alignItems: "center",

                    justifyContent: "center",

                    background:

                        "linear-gradient(180deg,#F8FBFF,#EEF5FF)"

                }}

            >

                <CircularProgress

                    size={65}

                    thickness={5}

                />

                <Typography

                    sx={{

                        mt: 4,

                        fontWeight: 700,

                        fontSize: 20

                    }}

                >

                    Loading Mediflow AI...

                </Typography>

                <Typography

                    color="text.secondary"

                >

                    Preparing Healthcare Intelligence Dashboard

                </Typography>

            </Box>

        );

    }

    return (

<>

    {/* Full Width Header */}

    <Box
        sx={{
            width: "100%",
            background: "#F7F9FC",
            px: 3,
            pt: 2
        }}
    >

        <Header
            onWarningClick={() => setWarningOpen(true)}
            onAboutClick={() => setAboutOpen(true)}
        />

    </Box>

    {/* Dashboard */}

    <Container
    maxWidth={false}
    disableGutters
    sx={{
        width: "100%",
        px: 3,
        py: 3,
        minHeight: "100vh",
        backgroundColor: "#F7F9FC"
    }}
>

           

            {/* PART 2 CONTINUES HERE */}
            {/* ===========================
                Dashboard Content
            ============================ */}

            {/* Summary Section */}

            <Box sx={{ mb: 4 }}>
                <SummaryCards data={forecast} />
            </Box>

            {/* ===========================
                Main Dashboard Grid
            ============================ */}

            <Grid container spacing={3}>

                {/* ===========================
                    LEFT SIDE
                ============================ */}

                <Grid item xs={12} lg={8}>

                    {/* Forecast */}

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            mb: 3,
                            borderRadius: 4
                        }}
                    >
                        <ForecastCard data={forecast} />
                    </Paper>

                    {/* AI Recommendation */}

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            mb: 3,
                            borderRadius: 4,
                            background:
                                "linear-gradient(135deg,#E8F5E9,#F7FFF8)",
                            border: "2px solid #A5D6A7"
                        }}
                    >
                        <Typography
                            variant="h5"
                            sx={{
                                mb: 2,
                                fontWeight: 700,
                                color: "#1B5E20"
                            }}
                        >
                            🤖 Gemini AI Recommendation
                        </Typography>

                        <AIRecommendation
    data={forecast}
    onOpen={() => setGeminiOpen(true)}
/>
                    </Paper>

                    {/* Monthly Trend */}

                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 4
                        }}
                    >

                        <Typography
                            variant="h5"
                            sx={{
                                mb: 2,
                                fontWeight: 700
                            }}
                        >
                            Monthly Medicine Demand
                        </Typography>

                        <Box
                            sx={{
                                mb: 3
                            }}
                        >
                            <AnalyticsFilters
                                year={year}
                                setYear={setYear}
                                medicine={medicine}
                                setMedicine={setMedicine}
                            />
                        </Box>

                        <MonthlyDemandChart
                            data={monthlyDemand}
                        />

                    </Paper>

                </Grid>

                {/* ===========================
                    RIGHT SIDE
                ============================ */}

                {/* ===========================
    Dashboard Analytics Row
=========================== */}

<Grid container spacing={3} sx={{ mt: 2 }}>

    {/* Health */}

    <Grid item xs={12} md={4}>

        <Paper
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 4,
                height: "100%"
            }}
        >
            <Typography
                variant="h6"
                fontWeight={700}
                mb={2}
            >
                Health Intelligence
            </Typography>

            <HealthInsights data={forecast} />

        </Paper>

    </Grid>

    {/* Medicine */}

    <Grid item xs={12} md={4}>

        <Paper
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 4,
                height: "100%"
            }}
        >
            <MedicineUsageChart
                data={medicineUsage}
            />
        </Paper>

    </Grid>

    {/* Disease */}

    <Grid item xs={12} md={4}>

        <Paper
            elevation={0}
            sx={{
                p: 2,
                borderRadius: 4,
                height: "100%"
            }}
        >
            <DiseaseDistributionChart
                data={diseaseData}
            />
        </Paper>

    </Grid>

</Grid>

            </Grid>

            {/* ===========================
                Redistribution
            ============================ */}

            <Paper
                elevation={0}
                sx={{
                    mt: 4,
                    p: 3,
                    borderRadius: 4
                }}
            >

                <Typography
                    variant="h5"
                    sx={{
                        mb: 2,
                        fontWeight: 700
                    }}
                >
                    Medicine Redistribution
                </Typography>

                <RedistributionTable
                    data={forecast}
                />

            </Paper>

            {/* PART 3 CONTINUES HERE */}

                        {/* ===========================
                Dialogs
            ============================ */}

            <WarningDialog
                open={warningOpen}
                onClose={() => setWarningOpen(false)}
                forecast={forecast}
            />

            <AboutDialog
                open={aboutOpen}
                onClose={() => setAboutOpen(false)}
            />

            <GeminiDialog
    open={geminiOpen}
    onClose={() => setGeminiOpen(false)}
    data={forecast}
/>

            {/* ===========================
                Footer
            ============================ */}

            <Box
                sx={{
                    mt: 4
                }}
            >
                <Footer />
            </Box>

        </Container>
        </>

    );

}