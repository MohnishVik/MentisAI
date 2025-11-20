import {
  LucideProps,
  BrainCircuit,
  Eye,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  Settings,
  Moon,
  Sun,
  Laptop,
  Check,
  MoreVertical,
  HelpCircle,
  Unplug,
  BatteryCharging,
  Loader2,
  type LucideIcon,
} from 'lucide-react';

export type Icon = LucideIcon;

export const Icons = {
  logo: (props: LucideProps) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
        fill="hsl(var(--primary))"
        opacity="0.9"
      />
      <path
        d="M9.5 13.5c-1.652 0-3.13.91-3.968 2.29a7.957 7.957 0 0 1-.371-2.29c0-1.841.626-3.53 1.685-4.887.276.578.691 1.085 1.209 1.493a5.03 5.03 0 0 1-1.055 2.894M14.5 13.5c1.652 0 3.13-.91 3.968-2.29a7.957 7.957 0 0 0 .371 2.29c0 1.841-.626 3.53-1.685 4.887-.276-.578-.691-1.085-1.209-1.493a5.03 5.03 0 0 0 1.055-2.894"
        fill="hsl(var(--accent))"
      />
      <path
        d="M8 11.5c.812 0 1.543-.342 2.073-.902a4.996 4.996 0 0 1 3.854 0c.53.56 1.26.902 2.073.902"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 9.5c0-2.481 2.462-4.5 5.5-4.5s5.5 2.019 5.5 4.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  google: (props: LucideProps) => (
    <svg viewBox="0 0 24 24" {...props}>
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
      <path d="M1 1h22v22H1z" fill="none" />
    </svg>
  ),
  spinner: Loader2,
  brain: BrainCircuit,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  user: User,
  logout: LogOut,
  settings: Settings,
  moon: Moon,
  sun: Sun,
  laptop: Laptop,
  check: Check,
  moreVertical: MoreVertical,
  focused: BrainCircuit,
  distracted: Unplug,
  drowsy: BatteryCharging,
  confused: HelpCircle,
};
