import { useLanguage } from "../i18n/LanguageContext";

interface PreferencesProps {
  preferences: {
    budget: string;
    servings: number;
    mealType: string;
    allergies: string[];
  };
  setPreferences: (p: PreferencesProps["preferences"]) => void;
}

const ALLERGIES = ["Gluten", "Soy", "Nuts", "Peanuts", "Sesame"];
const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack"];
const BUDGETS = ["Budget-friendly", "Moderate", "No limit"];

const PreferencesPanel = ({ preferences, setPreferences }: PreferencesProps) => {
  const { t } = useLanguage();

  const toggleAllergy = (a: string) => {
    const next = preferences.allergies.includes(a)
      ? preferences.allergies.filter((x) => x !== a)
      : [...preferences.allergies, a];
    setPreferences({ ...preferences, allergies: next });
  };

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-sm slide-up">
      <h2 className="text-2xl font-display font-bold text-card-foreground mb-6">
        {t("prefs.title")}
      </h2>

      <div className="space-y-6">
        <div>
          <label className="text-sm font-semibold text-foreground font-display mb-2 block">{t("prefs.mealType")}</label>
          <div className="flex flex-wrap gap-2">
            {MEAL_TYPES.map((mt) => (
              <button
                key={mt}
                onClick={() => setPreferences({ ...preferences, mealType: mt })}
                className={`px-4 py-2 rounded-lg text-sm font-display font-medium transition-all ${
                  preferences.mealType === mt
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(`meal.${mt}`)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-foreground font-display mb-2 block">{t("prefs.budget")}</label>
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <button
                key={b}
                onClick={() => setPreferences({ ...preferences, budget: b })}
                className={`px-4 py-2 rounded-lg text-sm font-display font-medium transition-all ${
                  preferences.budget === b
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(`budget.${b}`)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-foreground font-display mb-2 block">
            {t("prefs.servings")}: {preferences.servings}
          </label>
          <input
            type="range"
            min={1}
            max={8}
            value={preferences.servings}
            onChange={(e) => setPreferences({ ...preferences, servings: Number(e.target.value) })}
            className="w-full accent-primary"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-foreground font-display mb-2 block">{t("prefs.allergies")}</label>
          <div className="flex flex-wrap gap-2">
            {ALLERGIES.map((a) => (
              <button
                key={a}
                onClick={() => toggleAllergy(a)}
                className={`px-4 py-2 rounded-lg text-sm font-display font-medium transition-all ${
                  preferences.allergies.includes(a)
                    ? "bg-destructive text-destructive-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(`allergy.${a}`)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreferencesPanel;
