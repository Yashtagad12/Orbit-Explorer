import type { Launch } from "../../types/launch.types";

import {
  CalendarDays,
  MapPin,
  Rocket,
  Building2,
  ArrowUpRight,
} from "lucide-react";


interface LaunchCardProps {
  launch: Launch;
  onSelect: (launch : Launch) => void;
}

const LaunchCard = ({launch, onSelect,}: LaunchCardProps) => {

const launchDate = new Date(launch.net);

const formattedDate = Number.isNaN(launchDate.getTime()) ? "Date unavailable": launchDate.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle:"short",
});

 const statusClass = launch.status.abbrev
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  return (

    <article className="launch-card">
         <div className="launch-card-image">
            {
                launch.image?.image_url ? (
                    <img
            src={launch.image.image_url}
            alt={launch.image.name || launch.name}
            loading="lazy"
          />
                ) : ( <div className="launch-image-placeholder">
            <Rocket size={42} />
            <span>Mission imagery unavailable</span>
          </div>
          )  
            };

                    <span className={`launch-status ${statusClass}`}>
          {launch.status.abbrev}
        </span>
         </div>

          <div className="launch-card-content">
             <span className="launch-provider">
          <Building2 size={14} />
          {launch.launch_service_provider?.name ?? "Provider unavailable"}
        </span>

        <h3>{launch.name}</h3>

         <div className="launch-card-info">
            <p>
            <Rocket size={15} />
            <span>
              {launch.rocket.configuration.full_name ||
                launch.rocket.configuration.name}
            </span>
          </p>

          <p>
            <CalendarDays size={15} />
            <span>{formattedDate}</span>
          </p>

          <p>
            <MapPin size={15} />
            <span>
              {launch.pad?.location?.name ?? "Location unavailable"}
            </span>
          </p>


         </div>

         <button type="button" className="launch-details-button" onClick={() => onSelect(launch)}>
            Explore Mission
          <ArrowUpRight size={17} />
         </button>
          </div>
    </article>
  );
};

export default LaunchCard;