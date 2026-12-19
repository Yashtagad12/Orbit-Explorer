import { useEffect, useState } from "react";
import {
  Search,
  Rocket,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { Launch } from "../../types/launch.types";
import useLaunches from "../../hooks/useLaunches";
import LaunchGrid from "./LaunchGrid";

interface LaunchExplorerProps {
    onSelectLaunch: (launch: Launch) => void;
}

const LaunchExplorer = ({onSelectLaunch} : LaunchExplorerProps) => {

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

    const {
    launches,
    loading,
    error,
    totalCount,
    currentPage,
    hasNextPage,
    hasPreviousPage,
    goToNextPage,
    goToPreviousPage,
    resetPage,
    retry,
  } = useLaunches(search);

useEffect(() => {
const TimeoutId = window.setTimeout(() => {
    setSearch(searchInput.trim());
},600);

return () => {
    window.clearTimeout(TimeoutId);
}
},[searchInput]);

useEffect(() => {
    resetPage();
},[search ,resetPage]);

  return (
    <section className="launch-explorer" id="launches">
      <div className="launch-section-heading">
        <div>
          <span className="section-eyebrow">
            <Rocket size={15} />
            MISSION CONTROL
          </span>

          <h2>Upcoming Launches</h2>

          <p>
            Explore upcoming rocket launches and discover
            the missions taking humanity beyond Earth.
          </p>
        </div>

        <span className="launch-total">
          {totalCount.toLocaleString()} missions tracked
        </span>
      </div>

      <div className="launch-search-wrapper">
        <Search size={19} />

        <input
          type="search"
          value={searchInput}
          onChange={(event) =>
            setSearchInput(event.target.value)
          }
          placeholder="Search rockets, missions, agencies..."
          aria-label="Search upcoming launches"
        />

        {searchInput && (
          <button
            type="button"
            onClick={() => setSearchInput("")}
            aria-label="Clear launch search"
          >
            Clear
          </button>
        )}
      </div>

      <LaunchGrid
        launches={launches}
        loading={loading}
        error={error}
        onRetry={retry}
        onSelectLaunch={onSelectLaunch}
      />

      {!loading && !error && launches.length > 0 && (
        <div className="launch-pagination">
          <button
            type="button"
            disabled={!hasPreviousPage}
            onClick={goToPreviousPage}
          >
            <ChevronLeft size={17} />
            Previous
          </button>

          <span>Page {currentPage}</span>

          <button
            type="button"
            disabled={!hasNextPage}
            onClick={goToNextPage}
          >
            Next
            <ChevronRight size={17} />
          </button>
        </div>
      )}
    </section>
  );
};

export default LaunchExplorer;