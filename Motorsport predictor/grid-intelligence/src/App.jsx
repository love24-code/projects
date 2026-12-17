
import { useEffect, useState } from "react";

// Shared components
import DashboardLayout from "./components/DashboardLayout";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";

// Dashboard pages
import Overview from "./pages/Overview";
import Predictions from "./pages/Predictions";
import ModelAnalysis from "./pages/ModelAnalysis";
import FeatureImportance from "./pages/FeatureImportance";
import Methodology from "./pages/Methodology";

// Application configuration
import {
    DEFAULT_MOTORSPORT,
    getMotorsport
} from "./config/motorsports";

// Data service
import { getDashboardData } from "./services/dataService";

// Application styling
import "./App.css";

function App() {

    // Navigation state
    const [activePage, setActivePage] =
        useState("overview");

    // Motorsport state
    const [activeSeries, setActiveSeries] =
        useState(DEFAULT_MOTORSPORT);

    // Prediction filter state
    const [selectedModel, setSelectedModel] =
        useState("random_forest");

    const [selectedYear, setSelectedYear] =
        useState(null);

    const [selectedCheckpoint, setSelectedCheckpoint] =
        useState("50%");

    // Dashboard data state
    const [data, setData] = useState(null);

    // Request status
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Retry state
    const [retryCount, setRetryCount] = useState(0);

    // Identify the selected motorsport
    const series = getMotorsport(activeSeries);

    const accentColor = series?.color || "#E10600";

    // Retrieve dashboard data whenever the series
    // or selected machine learning model changes
    useEffect(() => {

        let cancelled = false;

        async function loadDashboardData() {

            setLoading(true);
            setError(null);

            try {

                const result = await getDashboardData(
                    activeSeries,
                    selectedModel
                );

                // Ignore outdated requests
                if (cancelled) {
                    return;
                }

                setData(result);

                const metadata = result.metadata;

                // Preserve the selected year when valid
                setSelectedYear((previousYear) => {

                    if (
                        previousYear != null &&
                        previousYear >= metadata.test_start_year &&
                        previousYear <= metadata.test_end_year
                    ) {
                        return previousYear;
                    }

                    return metadata.test_end_year;
                });

                // Convert numeric checkpoints to strings
                const availableCheckpoints =
                    metadata.checkpoints.map(
                        (checkpoint) => `${checkpoint}%`
                    );

                // Preserve the selected checkpoint when valid
                setSelectedCheckpoint(
                    (previousCheckpoint) => {

                        if (
                            availableCheckpoints.includes(
                                previousCheckpoint
                            )
                        ) {
                            return previousCheckpoint;
                        }

                        return availableCheckpoints[0] || "";
                    }
                );

            } catch (requestError) {

                if (!cancelled) {

                    console.error(
                        "Grid Intelligence data loading error:",
                        requestError
                    );

                    setError(requestError);
                    setData(null);
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }

        }

        loadDashboardData();

        // Prevent outdated requests from updating state
        return () => {
            cancelled = true;
        };

    }, [
        activeSeries,
        selectedModel,
        retryCount
    ]);

    // Handle dashboard navigation
    function handlePageChange(page) {

        setActivePage(page);

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }

    // Handle motorsport selection
    function handleSeriesChange(seriesId) {

        const nextSeries = getMotorsport(seriesId);

        // Prevent unavailable motorsports from loading
        if (
            !nextSeries ||
            nextSeries.status !== "available" ||
            seriesId === activeSeries
        ) {
            return;
        }

        setLoading(true);
        setError(null);
        setData(null);

        setActiveSeries(seriesId);

        // Reset filters for the new motorsport
        setSelectedModel("random_forest");
        setSelectedYear(null);
        setSelectedCheckpoint("50%");

        setActivePage("overview");

    }

    // Handle machine learning model selection
    function handleModelChange(model) {

        if (
            model === selectedModel ||
            !data?.metadata.models.includes(model)
        ) {
            return;
        }

        setLoading(true);
        setError(null);
        setSelectedModel(model);

    }

    // Retry a failed data request
    function retryLoad() {

        setLoading(true);
        setError(null);

        setRetryCount(
            (previousCount) => previousCount + 1
        );

    }

    // Determine which dashboard page to display
    function renderPage() {

        // Loading state
        if (loading) {

            return (
                <LoadingState
                    title={`Loading ${series?.name || "Grid Intelligence"}`}
                    message="Retrieving championship predictions and model analytics..."
                    accentColor={accentColor}
                />
            );

        }

        // Error state
        if (error) {

            return (
                <ErrorState
                    title="Unable to Load Motorsport Data"
                    message="The requested championship data could not be retrieved."
                    error={error}
                    onRetry={retryLoad}
                    accentColor={accentColor}
                />
            );

        }

        // Missing data state
        if (!data) {

            return (
                <ErrorState
                    title="No Dashboard Data Available"
                    message="The selected motorsport does not currently have accessible model results."
                    onRetry={retryLoad}
                    accentColor={accentColor}
                />
            );

        }

        // Dashboard page routing
        switch (activePage) {

            case "overview":

                return (
                    <Overview
                        data={data}
                        activeSeries={activeSeries}
                        setActiveSeries={handleSeriesChange}
                        selectedModel={selectedModel}
                    />
                );

            case "predictions":

                return (
                    <Predictions
                        data={data}
                        activeSeries={activeSeries}
                        selectedYear={selectedYear}
                        setSelectedYear={setSelectedYear}
                        selectedCheckpoint={selectedCheckpoint}
                        setSelectedCheckpoint={setSelectedCheckpoint}
                        selectedModel={selectedModel}
                        setSelectedModel={handleModelChange}
                    />
                );

            case "model-analysis":

                return (
                    <ModelAnalysis
                        data={data}
                        activeSeries={activeSeries}
                        selectedModel={selectedModel}
                        setSelectedModel={handleModelChange}
                    />
                );

            case "feature-importance":

                return (
                    <FeatureImportance
                        data={data}
                        activeSeries={activeSeries}
                        selectedModel={selectedModel}
                        setSelectedModel={handleModelChange}
                    />
                );

            case "methodology":

                return (
                    <Methodology
                        data={data}
                        activeSeries={activeSeries}
                    />
                );

            default:

                return (
                    <Overview
                        data={data}
                        activeSeries={activeSeries}
                        setActiveSeries={handleSeriesChange}
                        selectedModel={selectedModel}
                    />
                );

        }

    }

    return (
        <DashboardLayout
            activePage={activePage}
            setActivePage={handlePageChange}
            activeSeries={activeSeries}
            setActiveSeries={handleSeriesChange}
            metadata={data?.metadata}
        >

            {renderPage()}

        </DashboardLayout>
    );

}

export default App;
