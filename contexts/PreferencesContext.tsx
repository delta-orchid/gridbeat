"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { Preferences, PreferencesContextType } from "@/types";

const STORAGE_KEY = "gridbeat-preferences";
const preferenceListeners = new Set<() => void>();

function subscribeToPreferences(onStoreChange: () => void) {
  preferenceListeners.add(onStoreChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    preferenceListeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

function getPreferencesSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getPreferencesServerSnapshot(): string | null {
  return null;
}

export const defaultPreferences: Preferences = {
  gridWidth: 8,
  pushLayout: "4ths",
  pushMode: "chromatic",
  octaves: 2,
  visibleInstruments: ["piano", "launchpad"],
  guitarFrets: 12,
  ukuleleFrets: 12,
  activeChordName: "Major",
  synthType: "piano",
  favoriteChords: [],
};

export function migratePreferences(
  parsedPreferences: Record<string, unknown>,
): Preferences {
  const migrated = { ...parsedPreferences };
  if (Array.isArray(migrated.visibleInstruments)) {
    migrated.visibleInstruments = migrated.visibleInstruments.map(
      (inst: string) => (inst === "grid" ? "launchpad" : inst),
    );
  }
  return {
    ...defaultPreferences,
    ...(migrated as Partial<Preferences>),
  };
}

const PreferencesContext = createContext<PreferencesContextType>({
  preferences: defaultPreferences, // Provide default value here
  updatePreferences: () => {}, // Provide empty function as default
});

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storedPreferences = useSyncExternalStore(
    subscribeToPreferences,
    getPreferencesSnapshot,
    getPreferencesServerSnapshot,
  );

  const preferences = useMemo<Preferences>(() => {
    if (!storedPreferences) {
      return defaultPreferences;
    }
    try {
      const parsedPreferences = JSON.parse(storedPreferences);
      return migratePreferences(parsedPreferences);
    } catch (error) {
      console.error("Failed to parse stored preferences:", error);
      // Fallback to default preferences if there's an error
      return defaultPreferences;
    }
  }, [storedPreferences]);

  const updatePreferences = useCallback(
    (newPreferences: Partial<Preferences>) => {
      const updated = { ...preferences, ...newPreferences };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        preferenceListeners.forEach((listener) => listener());
      } catch (error) {
        console.error("Failed to save preferences:", error);
      }
    },
    [preferences],
  );

  return (
    <PreferencesContext.Provider value={{ preferences, updatePreferences }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
