
"use client";

import { useEffect, useRef, useState } from "react";
import { AppContext } from "@/lib/appContext";
import type { ThemePreference } from "@/lib/appContext";
import { createClient } from "@/lib/supabase/client";

const THEME_STORAGE_KEY = "buzaid-theme";

function isThemePreference(value: string | null): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userId, setUserId] = useState("");
  const [theme, setTheme] = useState<ThemePreference>("system");
  const [themeReady, setThemeReady] = useState(false);
  const themeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? "");
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Unable to restore the current Supabase session:", error);
        return;
      }

      setUserId(data.session?.user.id ?? "");
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isThemePreference(savedTheme)) {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.error("Unable to read the saved theme preference:", error);
    } finally {
      setThemeReady(true);
    }
  }, []);

  useEffect(() => {
    if (!themeReady) return;

    const applyTheme = (preference: ThemePreference, animate: boolean) => {
      const root = document.documentElement;
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      const isDark = preference === "dark" || (preference === "system" && prefersDark);

      if (animate) {
        root.classList.add("theme-transition");
        if (themeTimeout.current !== null) {
          window.clearTimeout(themeTimeout.current);
        }
        themeTimeout.current = window.setTimeout(() => {
          root.classList.remove("theme-transition");
          themeTimeout.current = null;
        }, 280);
      }

      root.classList.toggle("dark", isDark);
      root.dataset.theme = preference;
    };

    applyTheme(theme, true);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Unable to save the theme preference:", error);
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = () => {
      if (theme === "system") applyTheme("system", true);
    };
    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, [theme, themeReady]);

  return (
    <AppContext.Provider value={{ userId, setUserId, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}