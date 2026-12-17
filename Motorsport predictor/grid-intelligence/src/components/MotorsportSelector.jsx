
import {
    Flag,
    ChevronDown
} from "lucide-react";

import {
    MOTORSPORTS,
    getMotorsport
} from "../config/motorsports";

function MotorsportSelector({
    activeSeries,
    setActiveSeries
}) {
    const selectedSeries = getMotorsport(activeSeries);

    const handleSeriesChange = (event) => {
        const seriesId = event.target.value;
        const series = getMotorsport(seriesId);

        if (series?.status === "available") {
            setActiveSeries(seriesId);
        }
    };

    return (
        <div className="motorsport-selector">

            <label
                htmlFor="motorsport-select"
                className="selector-label"
            >
                Racing Series
            </label>

            <div className="selector-control">

                <Flag
                    size={18}
                    style={{
                        color: selectedSeries?.color
                    }}
                />

                <select
                    id="motorsport-select"
                    value={activeSeries}
                    onChange={handleSeriesChange}
                    className="series-select"
                >
                    {MOTORSPORTS.map((series) => (
                        <option
                            key={series.id}
                            value={series.id}
                            disabled={
                                series.status !== "available"
                            }
                        >
                            {series.name}
                            {series.status !== "available"
                                ? " — Coming Soon"
                                : ""}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={16}
                    className="selector-arrow"
                />

            </div>

            {selectedSeries && (
                <div className="selector-description">

                    <span
                        className="series-indicator"
                        style={{
                            backgroundColor: selectedSeries.color
                        }}
                    />

                    <span>{selectedSeries.category}</span>

                    <span>•</span>

                    <span>Championship Prediction</span>

                </div>
            )}

        </div>
    );
}

export default MotorsportSelector;
