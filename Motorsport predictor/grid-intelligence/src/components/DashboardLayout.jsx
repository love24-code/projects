
import Sidebar from "./Sidebar";
import Header from "./Header";

function DashboardLayout({
    children,
    activePage,
    setActivePage,
    activeSeries,
    setActiveSeries,
    metadata
}) {
    return (
        <div className="dashboard-layout">

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
                activeSeries={activeSeries}
                setActiveSeries={setActiveSeries}
            />

            <div className="dashboard-main">

                <Header
                    activePage={activePage}
                    activeSeries={activeSeries}
                    metadata={metadata}
                />

                <main className="dashboard-content">
                    {children}
                </main>

                <footer className="dashboard-footer">

                    <p>
                        Grid Intelligence | Motorsport Predictive Analytics
                    </p>

                    <p>
                        Historical machine learning analysis
                    </p>

                </footer>

            </div>

        </div>
    );
}

export default DashboardLayout;
