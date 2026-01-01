
import { useSearchParams, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { InvitationSettings } from '@/types/invitation';
import { getInvitationById } from '@/services/invitationService';
import { getGuests, updateGuestStatus } from '@/services/guestService';
import { Guest } from '@/types/invitation';
import { getThemeComponent } from '@/themes/themeRegistry';

const Invitation = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to') || 'Tamu Undangan';
  const [settings, setSettings] = useState<InvitationSettings | null>(null);
  const [currentGuest, setCurrentGuest] = useState<Guest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        setError('Link undangan tidak valid');
        setLoading(false);
        return;
      }

      try {
        const data = await getInvitationById(id);
        if (data) {
          setSettings(data);
        } else {
          setError('Undangan tidak ditemukan atau belum dipublikasikan');
        }
      } catch (err) {
        console.error(err);
        setError('Terjadi kesalahan saat memuat undangan');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Handle Guest Lookup and 'Opened' Status
  useEffect(() => {
    const trackGuest = async () => {
      if (settings?.id && guestName && guestName !== 'Tamu Undangan') {
        try {
          // Find guest by matching name (fuzzy/exact match)
          const guests = await getGuests(settings.id);
          // Simple exact match for now, or could use ID if we passed it in URL
          const foundGuest = guests.find(g => g.name.toLowerCase() === guestName.toLowerCase());

          if (foundGuest) {
            setCurrentGuest(foundGuest);
            // Only update if not already opened/responded to avoid spamming upgrades
            if (foundGuest.status === 'pending' || foundGuest.status === 'sent') {
              await updateGuestStatus(foundGuest.id, 'opened');
            }
          }
        } catch (err) {
          console.error("Failed to track guest", err);
        }
      }
    };
    if (settings && !loading) {
      trackGuest();
    }
  }, [settings, guestName, loading]);

  const handleRSVPSubmit = async (attendance: 'attending' | 'not-attending', guestCount: number, message: string) => {
    if (!currentGuest) {
      // Fallback for non-listed guests (public link) - just allow submission without status update
      return;
    }

    try {
      const newStatus = attendance === 'attending' ? 'confirmed' : 'declined';
      await updateGuestStatus(currentGuest.id, newStatus);
    } catch (error) {
      console.error("Failed to update RSVP status", error);
      throw error; // Let form handle error display
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-gold" />
      </div>
    );
  }

  if (error || !settings) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4 text-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Maaf</h1>
          <p className="text-muted-foreground">{error || 'Undangan tidak ditemukan'}</p>
        </div>
      </div>
    );
  }

  const ThemeComponent = getThemeComponent(settings.selectedThemeId);

  return (
    <>
      <Helmet>
        <title>{settings.eventName || `The Wedding of ${settings.groomName} & ${settings.brideName}`}</title>
        <meta name="description" content={`Undangan Pernikahan ${settings.groomName} & ${settings.brideName}`} />
      </Helmet>

      <ThemeComponent
        settings={settings}
        guestName={guestName}
        currentGuest={currentGuest}
        onRSVPSubmit={handleRSVPSubmit}
      />
    </>
  );
};

export default Invitation;
