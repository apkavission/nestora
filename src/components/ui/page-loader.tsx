
type PageLoaderProps = {
    message?: string;
    fullScreen?: boolean;
};

export default function PageLoader({
    message = "Preparing your experience",
    fullScreen = true,
}: PageLoaderProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-label="Loading"
            className={`nestora-loader ${fullScreen ? "nestora-loader-full" : "nestora-loader-inline"
                }`}
        >
            <div className="nestora-loader-content">
                <div className="nestora-orbit">
                    <div className="nestora-orbit-ring nestora-ring-one" />
                    <div className="nestora-orbit-ring nestora-ring-two" />
                    <div className="nestora-orbit-ring nestora-ring-three" />

                    <div className="nestora-loader-logo">
                        <span>N</span>
                    </div>

                    <span className="nestora-orbit-dot dot-one" />
                    <span className="nestora-orbit-dot dot-two" />
                    <span className="nestora-orbit-dot dot-three" />
                </div>

                <div className="nestora-loader-brand">NESTORA</div>

                <p className="nestora-loader-message">{message}</p>

                <div className="nestora-progress">
                    <div className="nestora-progress-bar" />
                </div>
            </div>
        </div>
    );
}
