/** The tabs in the order of the navigation. The IDs are also the keys of the names and icons. */
export const TABS = ['overview', 'patterns', 'efficiency', 'costs', 'environmental', 'battery', 'insights', 'myCar'] as const;
export type TabId = typeof TABS[number];

export interface Navigation {
  darkMode: boolean;
  activeTab: TabId;
  setActiveTab: (id: TabId) => void;
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
}
