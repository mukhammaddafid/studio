
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// --- Language Context ---
type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// --- ViewMode Context ---
export type ViewMode = 'auto' | 'desktop' | 'mobile';

interface ViewContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const ViewContext = createContext<ViewContextType | undefined>(undefined);


// --- Combined Provider ---
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  // Language state
  const [language, setLanguageState] = useState<Language>('id');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('kawanmakan-lang') as Language;
    if (savedLanguage && (savedLanguage === 'id' || savedLanguage === 'en')) {
      setLanguageState(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    localStorage.setItem('kawanmakan-lang', lang);
    setLanguageState(lang);
  };

  // ViewMode state
  const [viewMode, setViewModeState] = useState<ViewMode>('auto');

   useEffect(() => {
    const savedViewMode = localStorage.getItem('kawanmakan-viewmode') as ViewMode;
    if (savedViewMode) {
      setViewModeState(savedViewMode);
    }
  }, []);

  const setViewMode = (mode: ViewMode) => {
    localStorage.setItem('kawanmakan-viewmode', mode);
    setViewModeState(mode);
    // Force a page reload to apply the new view mode class
    window.location.reload();
  };

  useEffect(() => {
    document.documentElement.classList.remove('force-mobile', 'force-desktop');
    if (viewMode === 'mobile') {
      document.documentElement.classList.add('force-mobile');
    } else if (viewMode === 'desktop') {
      document.documentElement.classList.add('force-desktop');
    }
  }, [viewMode]);


  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <ViewContext.Provider value={{ viewMode, setViewMode }}>
        {children}
      </ViewContext.Provider>
    </LanguageContext.Provider>
  );
};

// --- Hooks ---
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const useView = () => {
  const context = useContext(ViewContext);
  if (context === undefined) {
    throw new Error('useView must be used within a LanguageProvider');
  }
  return context;
};
