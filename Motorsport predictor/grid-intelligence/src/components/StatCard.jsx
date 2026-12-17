
function StatCard({
    title,
    value,
    icon: Icon,
    description,
    accentColor = "#E10600"
}) {
    return (
        <article className="stat-card">

            {/* Card header */}
            <div className="stat-card-header">

                <span className="stat-card-title">
                    {title}
                </span>

                {Icon && (
                    <div
                        className="stat-card-icon"
                        style={{ color: accentColor }}
                    >
                        <Icon size={22} />
                    </div>
                )}

            </div>

            {/* Statistic value */}
            <div className="stat-card-value">
                {value ?? "N/A"}
            </div>

            {/* Supporting information */}
            {description && (
                <p className="stat-card-description">
                    {description}
                </p>
            )}

        </article>
    );
}

export default StatCard;
