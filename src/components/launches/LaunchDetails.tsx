import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Rocket,
  Building2,
  ExternalLink,
  Globe,
} from "lucide-react";
import type { Launch } from "../../types/launch.types";

interface LaunchDetailsProps {
  launch: Launch;
  onBack: () => void;
}

const LaunchDetails = ({ launch, onBack }: LaunchDetailsProps) => {
  const launchDate = new Date(launch.net);

  const formattedDate = Number.isNaN(launchDate.getTime())
    ? "Date unavailable"
    : launchDate.toLocaleString(undefined, {
        dateStyle: "full",
        timeStyle: "long",
      });

  return (
    <section className="launch-details-page">
      <button type="button" className="launch-back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Launches
      </button>

      <div className="launch-details-hero">
        {launch.image?.image_url && (
          <img
            src={launch.image.image_url}
            alt={launch.image.name || launch.name}
          />
        )}

        <div className="launch-details-overlay" />

        <div className="launch-details-heading">
          <span className="section-eyebrow">MISSION DETAILS</span>

          <span className="launch-status">{launch.status.name}</span>

          <h1>{launch.name}</h1>

          <p>{launch.launch_service_provider?.name ?? "Provider unavailable"}</p>
        </div>
      </div>

      <div className="launch-details-content">
        <div className="launch-detail-block">
          <CalendarDays size={22} />
          <div>
            <span>Scheduled Launch</span>
            <h3>{formattedDate}</h3>

            {launch.net_precision && (
              <p>Time precision: {launch.net_precision.name}</p>
            )}
          </div>
        </div>

        <div className="launch-detail-block">
          <Rocket size={22} />
          <div>
            <span>Launch Vehicle</span>
            <h3>{launch.rocket.configuration.full_name}</h3>
            <p>{launch.rocket.configuration.name}</p>
          </div>
        </div>

        <div className="launch-detail-block">
          <Building2 size={22} />
          <div>
            <span>Launch Provider</span>
            <h3>{launch.launch_service_provider?.name ?? "Provider unavailable"}</h3>
          </div>
        </div>

        <div className="launch-detail-block">
          <MapPin size={22} />
          <div>
            <span>Launch Location</span>
            <h3>{launch.pad?.location?.name ?? "Location unavailable"}</h3>
            <p>{launch.pad?.name ?? "Pad unavailable"}</p>
          </div>
        </div>
      </div>

      {launch.mission && (
        <div className="launch-mission-description">
          <span className="section-eyebrow">MISSION OVERVIEW</span>

          <h2>{launch.mission.name}</h2>

          {launch.mission.type && (
            <span className="mission-type">{launch.mission.type}</span>
          )}

          <p>
            {launch.mission.description ||
              "No mission description is currently available."}
          </p>
        </div>
      )}

      <div className="launch-details-footer">
        <div>
          <Globe size={18} />
          <span>
            {launch.webcast_live
              ? "Live webcast available"
              : "Webcast not currently live"}
          </span>
        </div>

        <a href={launch.url} target="_blank" rel="noreferrer">
          View API Record
          <ExternalLink size={15} />
        </a>
      </div>
    </section>
  );
};

export default LaunchDetails;
