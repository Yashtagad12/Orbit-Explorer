import type { ArticleCategory } from "../../types/api.types";
import { Globe, Newspaper, BookOpen, FileText } from "lucide-react";

interface CategoryTabsProps {
  category: ArticleCategory;
  onCategoryChange: (category: ArticleCategory) => void;
}

const categories: {
  id: ArticleCategory;
  label: string;
  description: string;
  icon: typeof Globe;
}[] = [
  {
    id: "all",
    label: "All",
    description: "Latest articles",
    icon: Globe,
  },
  {
    id: "articles",
    label: "Articles",
    description: "Space news",
    icon: Newspaper,
  },
  {
    id: "blogs",
    label: "Blogs",
    description: "Agency blogs",
    icon: BookOpen,
  },
  {
    id: "reports",
    label: "Reports",
    description: "Mission reports",
    icon: FileText,
  },
];

const CategoryTabs = ({ category, onCategoryChange }: CategoryTabsProps) => {
  return (
    <div className="category-tabs-wrapper">
      <div className="category-tabs-heading">
        <span>EXPLORE CONTENT</span>
        <h3>Discover the Universe</h3>
      </div>

      <div
        className="category-tabs"
        role="group"
        aria-label="Content categories"
      >
        {categories.map((item) => {
          const Icon = item.icon;
          const isActive = category === item.id;

          return (
            <button
              type="button"
              key={item.id}
              className={`category-tab ${isActive ? "active" : ""}`}
              onClick={() => onCategoryChange(item.id)}
              aria-label={item.label}
              aria-pressed={isActive}
            >
                   <span className="category-tab-icon">
                <Icon size={19} />
              </span>

              <span className="category-tab-content">
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;
