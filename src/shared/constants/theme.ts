export interface ThemeColors {
  // Main backgrounds
  background: string;
  cardBackground: string;
  
  // Text colors
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;  // For text on contrasting backgrounds
  
  // Accent colors
  primary: string;      // Main accent color
  primaryLight: string; // Lighter version of primary color
  primaryGradient: string[]; // Gradient colors [start, end] for primary
  secondary: string;    // Secondary accent
  danger: string;       // Red color for negative amounts
  success: string;      // Green color for positive amounts
  successGradient: string[]; // Gradient colors [start, end] for success/green
  error: string;        // Error color (alias for danger)
  warning: string;      // Warning color (orange/yellow)
  
  // Background colors for status states
  errorBackground: string;    // Light red background for error messages
  warningBackground: string;  // Light orange background for warnings
  successBackground: string;  // Light green background for success messages
  
  // UI elements
  border: string;
  divider: string;
  disabled: string;
  placeholder: string;
  highlight: string;
  shadow: string;
  
  // Android Navigation Bar Colors (NEW)
  navigationBar: string;       // Background color for Android navigation bar
  navigationBarText: string;   // Text/button color for Android navigation bar
}

export const  colors = {
    // background: SOFT_LAVENDER,        // Overall light background
    // cardBackground: WHITE,
    // textPrimary: BLACK,
    // textSecondary: '#5A5A5A',
    // textTertiary: '#A1A1A1',
    // textInverse: WHITE,               // Text on dark backgrounds
    // primary: GRADIENT_START_TEAL,     // Teal start color for buttons/icons
    // primaryLight: GRADIENT_LIGHT_TEAL, // Lighter teal for selected states
    // primaryGradient: [GRADIENT_START_TEAL, GRADIENT_END_CYAN], // [Teal, Cyan] gradient
    // secondary: TEAL,                  // Used in secondary action icons
    // danger: BRIGHT_RED,
    // success: SUCCESS_START,           // Green start color
    // successGradient: [SUCCESS_START, SUCCESS_END], // [Emerald-500, Emerald-400] gradient
    // error: BRIGHT_RED,                // Alias for danger
    warning: '#FFA726',               // Orange warning color
    errorBackground: '#FFEBEE',       // Light red background
    warningBackground: '#FFF3E0',      // Light orange background
    successBackground: '#E8F5E9',     // Light green background
    border: '#E2E2E2',
    divider: '#EAEAEA',
    disabled: '#C4C4C4',
    placeholder: '#AFAFAF',
    // highlight: GOLD_YELLOW,           // Tab indicator
    shadow: 'rgba(0,0,0,0.05)',
    
    // NEW: Navigation bar colors for Android
    // navigationBar: WHITE, // Match background color
    // navigationBarText: '#000000', // Black buttons for light theme
  }