import { useLanguage } from "../i18n/LanguageContext";

export interface Recipe {
  name: string;
  emoji: string;
  servings: number;
  prepTime: string;
  steps: string[];
  shoppingList: string[];
}

const RecipeOutput = ({ recipe }: { recipe: Recipe }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-sm slide-up space-y-6">
      <div className="text-center">
        <span className="text-5xl mb-3 block">{recipe.emoji}</span>
        <h2 className="text-3xl font-display font-bold text-card-foreground">{recipe.name}</h2>
        <p className="text-muted-foreground text-sm mt-1">
          {recipe.servings} {t("recipe.servings")} · {recipe.prepTime}
        </p>
      </div>

      <div>
        <h3 className="text-lg font-display font-semibold text-foreground mb-3">{t("recipe.steps")}</h3>
        <ol className="space-y-3">
          {recipe.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm font-body text-foreground">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold font-display">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-lg font-display font-semibold text-foreground mb-3">{t("recipe.shoppingList")}</h3>
        <div className="bg-muted rounded-lg p-4">
          <ul className="space-y-1.5">
            {recipe.shoppingList.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-sm font-body text-foreground">
                <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RecipeOutput;
