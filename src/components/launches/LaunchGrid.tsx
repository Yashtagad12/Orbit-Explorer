import type { Launch } from "../../types/launch.types";
import LaunchCard from "./LaunchCard";

import {
  AlertCircle,
  RefreshCw,
  Rocket,
} from "lucide-react";

interface LaunchGridProps {
  launches: Launch[];
  loading: boolean;
  error: null | string;
  onRetry: () => void;
  onSelectLaunch: (launch: Launch) => void;
}

const LaunchGrid = ({
  launches,
  loading,
  error,
  onRetry,
  onSelectLaunch,
}: LaunchGridProps) => {
  if (loading) {
    return (
      <div className="launch-state">
        <div className="launch-loader" />
        <p>Scanning the launch database...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="launch-state launch-error">
        <AlertCircle size={34} />
        <h3>Launch data unavailable</h3>
        <p>{error}</p>
        <button
          type="button"
          className="launch-retry-button"
          onClick={() => onRetry}
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  if (launches.length === 0) {
    return (
      <div className="launch-state launch-empty">
        <Rocket size={38} />
        <h3>No launches found</h3>
        <p>Try another search term to explore more missions.</p>
      </div>
    );
  }

  return (
  <div className="launch-grid">
{launches.map((launch) => (
<LaunchCard
key={launch.id}
launch={launch}
onSelect={onSelectLaunch}
/>
))
}
  </div>
  );
};

export default LaunchGrid;
