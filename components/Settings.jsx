"use client";
import { SettingsIcon, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  const [settingOpen, setSettingOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const t = useTranslations("Settings");
  const [mounted, setMounted] = useState(false);

  // Ensure theme is mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const switchLang = (locale) => {
    // Preserve the full path including hash and query params
    const currentPath = pathname.slice(3); // Remove the current locale from path
    const newPath = `/${locale}${currentPath}`;
    router.push(newPath);

    // Close settings after language change on mobile
    if (window.innerWidth < 768) {
      setSettingOpen(false);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const openSettings = () => {
    setSettingOpen(!settingOpen);
  };

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && settingOpen) {
        setSettingOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [settingOpen]);

  // Prevent body scroll when settings is open on mobile
  useEffect(() => {
    if (settingOpen && window.innerWidth < 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [settingOpen]);

  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* Settings Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={openSettings}
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
          aria-label={t("settings")}
        >
          <SettingsIcon
            className={`w-5 h-5 text-primary-foreground transition-transform duration-300 ${settingOpen ? "rotate-90" : "group-hover:rotate-45"}`}
          />
        </button>
      </div>

      {/* Backdrop for mobile */}
      {settingOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-200"
          onClick={() => setSettingOpen(false)}
        />
      )}

      {/* Settings Panel */}
      {settingOpen && (
        <div className="fixed bottom-24 right-6 z-50 md:absolute md:bottom-20 md:right-0 w-[calc(100%-3rem)] md:w-80 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-2 fade-in duration-200">
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-primary/5 to-primary/10 border-b border-border flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground text-lg">
                {t("title")}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t("subtitle")}
              </p>
            </div>
            <button
              onClick={() => setSettingOpen(false)}
              className="p-1 rounded-lg hover:bg-secondary transition-colors md:hidden"
              aria-label={t("close")}
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Theme Section with shadcn Switch */}
          <div className="px-5 py-4 border-b border-border hover:bg-secondary/30 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 flex items-center justify-center">
                  <span className="text-lg">
                    {theme === "dark" ? "🌙" : "☀️"}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-foreground">
                    {t("theme")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {theme === "dark" ? t("darkMode") : t("lightMode")}
                  </div>
                </div>
              </div>
              <Switch
                checked={theme === "light"}
                onCheckedChange={toggleTheme}
                aria-label={t("toggleTheme")}
              />
            </div>
          </div>

          {/* Language Section */}
          <div className="px-5 py-4 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 flex items-center justify-center">
                  <span className="text-lg">🌐</span>
                </div>
                <div>
                  <div className="font-medium text-foreground">
                    {t("language")}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {currentLocale === "en" ? "English" : "العربية"}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => switchLang("en")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentLocale === "en"
                      ? "bg-primary text-primary-foreground shadow-md scale-105"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105"
                  }`}
                  aria-label={t("english")}
                >
                  EN
                </button>
                <button
                  onClick={() => switchLang("ar")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentLocale === "ar"
                      ? "bg-primary text-primary-foreground shadow-md scale-105"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105"
                  }`}
                  aria-label={t("arabic")}
                >
                  AR
                </button>
              </div>
            </div>
          </div>

          {/* Footer with close button for desktop */}
          <div className="px-5 py-3 bg-secondary/20 border-t border-border hidden md:block">
            <button
              onClick={() => setSettingOpen(false)}
              className="w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("close")}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Settings;
