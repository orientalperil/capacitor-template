import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { ref } from 'vue';

export type StyleMode = 'ios' | 'md';

const THEME_KEY = 'theme';
const MODE_KEY = 'mode';

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

export const isDark = ref(false);

const applyTheme = (dark: boolean) => {
  isDark.value = dark;
  const root = document.documentElement;
  root.classList.toggle('ion-palette-dark', dark);
  // Keeps native controls and scrollbars in step with the palette.
  root.style.colorScheme = dark ? 'dark' : 'light';
  if (Capacitor.isNativePlatform()) {
    // Style.Dark means light text for dark backgrounds.
    StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light }).catch(console.error);
  }
};

/** Applies the saved theme, or follows the system theme until the user picks one. */
export const initTheme = (): void => {
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved ? saved === 'dark' : systemDark.matches);
  systemDark.addEventListener('change', (event) => {
    if (!localStorage.getItem(THEME_KEY)) applyTheme(event.matches);
  });
};

export const setDark = (dark: boolean): void => {
  localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  applyTheme(dark);
};

/** The saved style, or undefined to let Ionic choose one for the platform. */
export const getSavedMode = (): StyleMode | undefined => {
  const saved = localStorage.getItem(MODE_KEY);
  return saved === 'ios' || saved === 'md' ? saved : undefined;
};

/** Ionic fixes the style of each component at startup, so switching needs a reload. */
export const setMode = (mode: StyleMode): void => {
  localStorage.setItem(MODE_KEY, mode);
  window.location.reload();
};
