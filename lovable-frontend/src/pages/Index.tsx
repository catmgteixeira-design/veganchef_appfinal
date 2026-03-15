import { useState, useRef, useEffect } from "react";
import HeroSection from "../components/HeroSection";
import IngredientInput from "../components/IngredientInput";
import PreferencesPanel from "../components/PreferencesPanel";
import RecipeOutput, { type Recipe } from "../components/RecipeOutput";
import HistoryTimeline, { type HistoryItem } from "../components/HistoryTimeline";
import EmailPanel from "../components/EmailPanel";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { Loader2, Mail } from "lucide-react";
import { toast } from "../hooks/use-toast";
import { useLanguage } from "../i18n/LanguageContext";

const MOCK_RECIPES: Recipe[] = [
  {
    name: "Spicy Chickpea & Spinach Stew",
    emoji: "🥘",
    servings: 4,
    prepTime: "25 min",
    steps: [
      "Heat olive oil in a large pot over medium heat.",
      "Sauté diced onion and garlic until fragrant, about 3 minutes.",
      "Add cumin, smoked paprika, and a pinch of cayenne. Stir for 30 seconds.",
      "Pour in canned tomatoes and drained chickpeas. Simmer 12 minutes.",
      "Stir in fresh spinach until wilted. Season with salt, pepper, and lemon juice.",
      "Serve over rice or with crusty bread.",
    ],
    shoppingList: ["Canned chickpeas", "Fresh spinach", "Canned tomatoes", "Cumin", "Smoked paprika", "Lemon"],
  },
  {
    name: "Creamy Avocado Pasta",
    emoji: "🍝",
    servings: 2,
    prepTime: "15 min",
    steps: [
      "Cook pasta according to package instructions. Reserve ½ cup pasta water.",
      "Blend ripe avocado, garlic, basil, lemon juice, and nutritional yeast until smooth.",
      "Toss drained pasta with the avocado sauce, adding pasta water for creaminess.",
      "Season with salt, pepper, and red pepper flakes.",
      "Top with cherry tomatoes and fresh basil.",
    ],
    shoppingList: ["Pasta", "Ripe avocado", "Fresh basil", "Nutritional yeast", "Cherry tomatoes", "Lemon"],
  },
  {
    name: "Rainbow Buddha Bowl",
    emoji: "🥗",
    servings: 2,
    prepTime: "20 min",
    steps: [
      "Cook quinoa according to package directions and let cool slightly.",
      "Roast sweet potato cubes at 400°F for 18 minutes until tender.",
      "Prepare tahini dressing: whisk tahini, lemon, garlic, maple syrup, and water.",
      "Arrange quinoa, sweet potato, sliced avocado, shredded carrot, edamame, and red cabbage in bowls.",
      "Drizzle with tahini dressing and top with sesame seeds.",
    ],
    shoppingList: ["Quinoa", "Sweet potato", "Tahini", "Edamame", "Red cabbage", "Sesame seeds"],
  },
];

const Index = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState<"hero" | "input" | "result">("hero");
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [preferences, setPreferences] = useState({
    budget: "Moderate",
    servings: 2,
    mealType: "Dinner",
    allergies: [] as string[],
  });
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showEmail, setShowEmail] = useState(false);

  const inputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vegan-history");
      if (saved) setHistory(JSON.parse(saved));
    } catch {}
  }, []);

  const saveHistory = (r: Recipe) => {
    const item: HistoryItem = {
      id: Date.now().toString(),
      name: r.name,
      emoji: r.emoji,
      date: new Date().toLocaleDateString(),
      ingredients: [...ingredients],
    };
    const next = [item, ...history].slice(0, 20);
    setHistory(next);
    localStorage.setItem("vegan-history", JSON.stringify(next));
  };

  const handleGetStarted = () => {
    setStep("input");
    setTimeout(() => inputRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleGenerate = async () => {
    if (ingredients.length === 0) {
      toast({ title: t("generate.addFirst"), variant: "destructive" });
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const picked = MOCK_RECIPES[Math.floor(Math.random() * MOCK_RECIPES.length)];
    const result = { ...picked, servings: preferences.servings };
    setRecipe(result);
    saveHistory(result);
    setStep("result");
    setLoading(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHistorySelect = (id: string) => {
    const item = history.find((h) => h.id === id);
    if (item) {
      setIngredients(item.ingredients);
      setStep("input");
    }
  };

  const handleEmailSend = (email: string) => {
    toast({ title: t("email.sent"), description: `${t("email.sentTo")} ${email}` });
    setShowEmail(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => { setStep("hero"); setRecipe(null); }}
            className="font-display font-bold text-lg text-foreground"
          >
            🌱 VeganChef
          </button>
          <div className="flex items-center gap-3">
            {recipe && (
              <button
                onClick={() => setShowEmail(true)}
                className="text-sm font-display font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
              >
                <Mail size={16} /> {t("header.emailList")}
              </button>
            )}
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-8">
        {step === "hero" && (
          <>
            <HeroSection onGetStarted={handleGetStarted} />
            <HistoryTimeline items={history} onSelect={handleHistorySelect} />
          </>
        )}

        {step === "input" && (
          <div ref={inputRef} className="space-y-6">
            <IngredientInput ingredients={ingredients} setIngredients={setIngredients} />
            <PreferencesPanel preferences={preferences} setPreferences={setPreferences} />

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-accent text-accent-foreground rounded-lg py-4 font-display font-bold text-lg card-lift shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> {t("generate.loading")}
                </>
              ) : (
                t("generate.btn")
              )}
            </button>

            <button
              onClick={() => { setStep("hero"); }}
              className="w-full text-center text-sm text-muted-foreground hover:text-foreground font-display transition-colors"
            >
              {t("generate.back")}
            </button>
          </div>
        )}

        {step === "result" && recipe && (
          <div className="space-y-6">
            {showEmail && (
              <EmailPanel onSend={handleEmailSend} onClose={() => setShowEmail(false)} />
            )}
            <RecipeOutput recipe={recipe} />

            <div className="flex gap-3">
              <button
                onClick={() => setStep("input")}
                className="flex-1 bg-muted text-foreground rounded-lg py-3 font-display font-semibold text-sm card-lift"
              >
                {t("result.tryAgain")}
              </button>
              <button
                onClick={() => setShowEmail(true)}
                className="flex-1 bg-primary text-primary-foreground rounded-lg py-3 font-display font-semibold text-sm card-lift"
              >
                {t("result.emailList")}
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="text-center py-8 text-xs text-muted-foreground font-body">
        {t("footer.text")}
      </footer>
    </div>
  );
};

export default Index;
