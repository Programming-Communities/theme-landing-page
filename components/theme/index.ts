// Theme Context
export { ThemeProvider, useTheme } from './contexts/ThemeContext';
export { default as ThemeProviderWrapper } from './providers/ThemeProviderWrapper';

// Theme Config
export { THEMES_CONFIG, FONT_OPTIONS, getAvailableThemes } from './config/themeConfig';

// Device Components
export { default as DeviceAwareNavbar } from '../device/DeviceAwareNavbar';
export { default as useDeviceDetection } from '../device/useDeviceDetection';

// Unified Theme Controls (replaces all floating buttons)
export { default as ThemeControls } from './ui/ThemeControls';

// Legacy UI Components (kept for backward compatibility)
export { default as ThemeSettingsButton } from './ui/ThemeSettingsButton';
export { default as DarkModeToggle } from './ui/DarkModeToggle';
export { default as FontSelector } from './ui/FontSelector';
export { default as ThemeSelector } from './ui/ThemeSelector';
export { default as ThemeInfo } from './ui/ThemeInfo';

// CSS
import './css/theme-utilities.css';