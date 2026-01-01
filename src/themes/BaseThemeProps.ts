
import { InvitationSettings, Guest } from '@/types/invitation';

export interface BaseThemeProps {
  settings: InvitationSettings;
  guestName?: string;
  currentGuest?: Guest | null;
  onRSVPSubmit: (attendance: 'attending' | 'not-attending', guestCount: number, message: string) => Promise<void>;
}
