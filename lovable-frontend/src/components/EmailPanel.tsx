import { useState } from "react";
import { Mail, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const EmailPanel = ({
  onSend,
  onClose,
}: {
  onSend: (email: string) => void;
  onClose: () => void;
}) => {
  const [email, setEmail] = useState("");
  const { t } = useLanguage();

  return (
    <div className="bg-card rounded-lg p-6 md:p-8 shadow-sm slide-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-display font-bold text-card-foreground flex items-center gap-2">
          <Mail size={20} /> {t("email.title")}
        </h2>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X size={20} />
        </button>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        {t("email.subtitle")}
      </p>
      <div className="flex gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 bg-background border border-input rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring font-body text-sm"
        />
        <button
          onClick={() => email.trim() && onSend(email.trim())}
          className="bg-accent text-accent-foreground rounded-lg px-6 py-3 font-display font-semibold card-lift text-sm"
        >
          {t("email.send")}
        </button>
      </div>
    </div>
  );
};

export default EmailPanel;
