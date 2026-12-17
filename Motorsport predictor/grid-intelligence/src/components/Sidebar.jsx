
import {
    Flag,
    LayoutDashboard,
    Trophy,
    ChartNoAxesCombined,
    ChartBar,
    BookOpen,
    Lock
} from "lucide-react";

import { MOTORSPORTS } from "../config/motorsports";

const navigationItems = [
    {
        id: "overview",
        label: "Overview",
        icon: LayoutDashboard
    },
    {
        id: "predictions",
        label: "Predictions",
        icon: Trophy
    },
    {
        id: "model-analysis",
        label: "Model Analysis",
        icon: ChartNoAxesCombined
    },
    {
        id: "feature-importance",
        label: "Feature Importance",
        icon: ChartBar
    },
    {
        id: "methodology",
        label: "Methodology",
        icon: BookOpen
    }
];

function Sidebar({
    activePage,
    setActivePage,
    activeSeries,
    setActiveSeries
}) {
    return (
        <aside className="sidebar">

            {/* Application branding */}
            <div className="sidebar-brand">
                <Flag size={28} />

                <div>
                    <h2>Grid Intelligence</h2>
                    <p>Motorsport Analytics</p>
                </div>
            </div>

            {/* Dashboard navigation */}
            <div className="sidebar-section">
                <h3 className="sidebar-section-title">
                    Workspace
                </h3>

                <nav className="sidebar-navigation">
                    {navigationItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                className={`nav-item ${
                                    activePage === item.id
                                        ? "active"
                                        : ""
                                }`}
                                onClick={() =>
                                    setActivePage(item.id)
                                }
                                aria-current={
                                    activePage === item.id
                                        ? "page"
                                        : undefined
                                }
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Motorsport navigation */}
            <div className="sidebar-section">
                <h3 className="sidebar-section-title">
                    Motorsports
                </h3>

                <nav className="motorsport-navigation">
                    {MOTORSPORTS.map((series) => {
                        const available =
                            series.status === "available";

                        return (
                            <button
                                key={series.id}
                                type="button"
                                disabled={!available}
                                className={`series-item ${
                                    activeSeries === series.id
                                        ? "active"
                                        : ""
                                } ${
                                    !available
                                        ? "unavailable"
                                        : ""
                                }`}
                                onClick={() =>
                                    setActiveSeries(series.id)
                                }
                            >
                                <span
                                    className="series-indicator"
                                    style={{
                                        backgroundColor: series.color
                                    }}
                                />

                                <span>{series.name}</span>

                                {!available && (
                                    <Lock size={13} />
                                )}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Sidebar footer */}
            <div className="sidebar-footer">
                <div className="system-status">
                    <span className="status-dot" />
                    Historical data mode
                </div>

                <p>Grid Intelligence v1.0</p>
            </div>

        </aside>
    );
}

export default Sidebar;
