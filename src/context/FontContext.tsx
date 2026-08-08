'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type FontSettings = {
  enStylish: string;
  enTechnical: string;
  enChat: string;
  enLogin: string;
  faStylish: string;
  faChat: string;
};

const defaultFontSettings: FontSettings = {
  enStylish: 'Century',
  enTechnical: 'Console',
  enChat: 'Comic Sans MS',
  enLogin: 'Segoe Script',
  faStylish: 'Calibri',
  faChat: 'Calibri',
};

type FontContextType = {
  fonts: FontSettings;
  updateFont: (key: keyof FontSettings, value: string) => void;
};

const FontContext = createContext<FontContextType>({
  fonts: defaultFontSettings,
  updateFont: () => {},
});

export function FontProvider({ children }: { children: React.ReactNode }) {
  const [fonts, setFonts] = useState<FontSettings>(defaultFontSettings);

  useEffect(() => {
    const saved = localStorage.getItem('mapos_font_settings');
    if (saved) {
      try {
        setFonts(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse font settings', e);
      }
    }
  }, []);

  const updateFont = (key: keyof FontSettings, value: string) => {
    setFonts((prev) => {
      const next = { ...prev, [key]: value };
      localStorage.setItem('mapos_font_settings', JSON.stringify(next));
      return next;
    });
  };

  return (
    <FontContext.Provider value={{ fonts, updateFont }}>
      <div
        style={{
          ['--font-en-stylish' as string]: fonts.enStylish === 'Century' ? '"Century", Georgia, serif' : fonts.enStylish,
          ['--font-en-technical' as string]: fonts.enTechnical === 'Console' ? 'Consolas, "Console", "Courier New", monospace' : fonts.enTechnical,
          ['--font-en-chat' as string]: fonts.enChat === 'Comic Sans MS' ? '"Comic Sans MS", "MV Boli", cursive' : fonts.enChat,
          ['--font-en-login' as string]: fonts.enLogin === 'Segoe Script' ? '"Segoe Script", "Brush Script MT", cursive' : fonts.enLogin,
          ['--font-fa-stylish' as string]: fonts.faStylish === 'Calibri' ? 'Calibri, Tahoma, sans-serif' : fonts.faStylish,
          ['--font-fa-chat' as string]: fonts.faChat === 'Calibri' ? 'Calibri, Tahoma, sans-serif' : fonts.faChat,
        }}
      >
        {children}
      </div>
    </FontContext.Provider>
  );
}

export function useFont() {
  return useContext(FontContext);
}
