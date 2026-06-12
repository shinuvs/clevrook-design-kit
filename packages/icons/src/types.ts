export type IconColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'inverse'
  | 'disabled';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export const iconNames = [
  'Check',
  'X',
  'ChevronDown',
  'ChevronUp',
  'ChevronLeft',
  'ChevronRight',
  'Search',
  'Plus',
  'Minus',
  'AlertCircle',
  'Info',
  'AlertTriangle',
  'Home',
  'Settings',
  'User',
  'Mail',
  'Lock',
  'Eye',
  'EyeOff',
  'Star',
  'MapPin',
] as const;

export type IconName = (typeof iconNames)[number];
