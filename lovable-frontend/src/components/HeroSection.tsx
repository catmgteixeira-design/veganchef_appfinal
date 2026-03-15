import heroVeggies from "../hero-veggies.png";
import { useLanguage } from "../i18n/LanguageContext";

const HeroSection = ({ onGetStarted }: { onGetStarted: () => void }) => {
  const { t } = useLanguage();

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted opacity-60" />
      <div className="relative z-10 max-w-2xl mx-auto slide-up">
        <img
          src={heroVeggies}
          alt="Fresh vegetables illustration"
          className="w-64 h-auto mx-auto mb-8"
        />
        <h1 className="text-4xl md:text-6xl font-bold font-display text-foreground mb-4 leading-tight">
          {t("hero.title1")} <br />
          <span className="text-primary">{t("hero.title2")}</span> 🌱
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg mx-auto font-body">
          {t("hero.subtitle")}
        </p>
        <button
          onClick={onGetStarted}
          className="font-display font-semibold text-lg px-10 py-4 rounded-lg bg-accent text-accent-foreground card-lift shadow-lg hover:shadow-xl"
        >
          {t("hero.cta")}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
