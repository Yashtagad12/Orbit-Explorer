import { Rocket, Newspaper, Telescope, ArrowRight } from "lucide-react";

interface DiscoveryCategory {
  id: number;
  title: string;
  description: string;
  icon: typeof Rocket;
  label: string;
}
const categories: DiscoveryCategory[] = [
  {
    id: 1,
    title: "Space Missions",
    description:
      "Explore remarkable missions, spacecraft launches, and humanity's journey beyond Earth.",
    icon: Rocket,
    label: "MISSIONS",
  },
  {
    id: 2,
    title: "Cosmic News",
    description:
      "Stay connected with the latest discoveries, research, and developments in space.",
    icon: Newspaper,
    label: "LATEST STORIES",
  },
  {
    id: 3,
    title: "Space Discoveries",
    description:
      "Discover distant galaxies, mysterious planets, and extraordinary cosmic phenomena.",
    icon: Telescope,
    label: "DISCOVERIES",
  },
];

const DiscoverySection = () => {
  return (
    <section className="discovery-section" id="discover">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">EXPLORE THE INFINITE</span>

          <h2>
            A universe of <span>discoveries.</span>
          </h2>
        </div>

        <p>
          From groundbreaking missions to remarkable scientific discoveries,
          find your next cosmic story.
        </p>
      </div>

      <div className="discovery-grid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <article key={category.id} className="discovery-card">
              <div className="discovery-card-top">
                <span>{category.label}</span>
                <ArrowRight size={20}/>
              </div>

               <div className="discovery-icon">
                <Icon size={30} strokeWidth={1.5}/>
               </div>

               <h3>{category.title}</h3>
               <p>{category.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default DiscoverySection;
