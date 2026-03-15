import { useState } from "react";
import { X, Plus } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

interface IngredientInputProps {
  ingredients: string[];
  setIngredients: (items: string[]) => void;
}

const IngredientInput = ({ ingredients, setIngredients }: IngredientInputProps) => {
  const [value, setValue] = useState("");
  const { t } = useLanguage();

  const addIngredient = () => {
    const trimmed = value.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setValue("");
    }
  };

  const remove = (item: string) => {
    setIngredients(ingredients.filter((i) => i !== item));
  };

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-sm slide-up">
      <h2 className="text-2xl font-display font-bold text-card-foreground mb-2">
        {t("ingredients.title")}
      </h2>
      <p className="text-muted-foreground mb-6 text-sm">{t("ingredients.subtitle")}</p>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addIngredient()}
          placeholder={t("ingredients.placeholder")}
          className="flex-1 bg-background border border-input rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring font-body text-sm"
        />
        <button
          onClick={addIngredient}
          className="bg-primary text-primary-foreground rounded-lg px-4 py-3 font-display font-semibold card-lift flex items-center gap-1"
        >
          <Plus size={18} /> {t("ingredients.add")}
        </button>
      </div>

      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 bg-muted text-foreground rounded-lg px-3 py-1.5 text-sm font-body"
            >
              {item}
              <button
                onClick={() => remove(item)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default IngredientInput;
