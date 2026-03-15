import { Clock } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

export interface HistoryItem {
  id: string;
  name: string;
  emoji: string;
  date: string;
  ingredients: string[];
}

interface HistoryTimelineProps {
  items: HistoryItem[];
  onSelect: (id: string) => void;
}

const HistoryTimeline = ({ items, onSelect }: HistoryTimelineProps) => {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-sm slide-up">
      <h2 className="text-2xl font-display font-bold text-card-foreground mb-4 flex items-center gap-2">
        <Clock size={22} /> {t("history.title")}
      </h2>
      <div className="space-y-3">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className="w-full text-left bg-muted rounded-lg p-4 card-lift flex items-center gap-4"
          >
            <span className="text-2xl">{item.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-foreground text-sm truncate">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.date}</p>
            </div>
            <span className="text-xs text-muted-foreground bg-background rounded-lg px-2 py-1">
              {item.ingredients.length} {t("history.items")}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HistoryTimeline;
