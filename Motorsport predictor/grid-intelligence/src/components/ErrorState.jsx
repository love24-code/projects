
import {
    AlertTriangle,
    RefreshCw,
    Database
} from "lucide-react";

function ErrorState({
    title = "Unable to Load Data",
    message = "An error occurred while retrieving motorsport analytics.",
    error = null,
    onRetry,
    accentColor = "#E10600"
}) {
    const errorMessage =
        error instanceof Error
            ? error.message
            : error;

    return (
        <section
            className="error-state"
            role="alert"
        >

            {/* Error icon */}
            <div className="error-icon-container">
                <AlertTriangle
                    size={48}
                    className="error-icon"
                    aria-hidden="true"
                />
            </div>

            {/* Error heading */}
            <div className="error-content">

                <h2>{title}</h2>

                <p>{message}</p>

            </div>

            {/* Technical error details */}
            {errorMessage && (
                <details className="error-details">

                    <summary>
                        <Database size={16} />
                        Technical Details
                    </summary>

                    <p>{String(errorMessage)}</p>

                </details>
            )}

            {/* Retry action */}
            {typeof onRetry === "function" && (
                <button
                    type="button"
                    className="retry-button"
                    onClick={onRetry}
                    style={{
                        backgroundColor: accentColor
                    }}
                >
                    <RefreshCw size={18} />

                    Try Again

                </button>
            )}

            {/* Additional guidance */}
            <div className="error-help">
                <p>
                    If the problem persists, verify that
                    the selected motorsport's data files
                    are available.
                </p>
            </div>

        </section>
    );
}

export default ErrorState;
