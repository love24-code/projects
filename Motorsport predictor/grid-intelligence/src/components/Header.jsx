
import {
    Flag,
    Database,
    CalendarDays
} from "lucide-react";

import { getMotorsport } from "../config/motorsports";

const pageTitles = {
    overview: "Overview",
    predictions: "Championship Predictions",
    "model-analysis": "Model Analysis",
    "feature-importance": "Feature Importance",
    methodology: "Methodology"
};

function Header({
    activePage,
    activeSeries,
    metadata
}) {
    const series = getMotorsport(activeSeries);

    const pageTitle =
        pageTitles[activePage] || "Dashboard";

    return (
        <header className="dashboard-header">

            {/* Page information */}
            <div className="header-left">

                <div className="header-breadcrumb">
                    <Flag size={15} />

                    <span>
                        {series?.name || "Motorsport"}
                    </span>

                    <span>/</span>

                    <span>{pageTitle}</span>
                </div>

                <h1>{pageTitle}</h1>

                <p>
                    Motorsport predictive analytics
                    and championship intelligence
                </p>

            </div>

            {/* Dataset information */}
            <div className="header-right">

                {metadata && (
                    <div className="header-data-range">
                        <CalendarDays size={18} />

                        <div>
                            <span>Historical Dataset</span>

                            <strong>
                                {metadata.dataset_start_year}
                                {" – "}
                                {metadata.dataset_end_year}
                            </strong>
                        </div>
                    </div>
                )}

                <div className="header-data-status">
                    <Database size={18} />

                    <div>
                        <span>Data Mode</span>

                        <strong>Historical</strong>
                    </div>

                    <span className="status-dot" />
                </div>

            </div>

        </header>
    );
}

export default Header;
