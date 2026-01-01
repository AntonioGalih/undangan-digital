import { useState } from 'react';
import { Theme, ThemeCustomization } from '@/types/invitation';
import { ThemeCard } from './ThemeCard';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { ThemeCustomizer } from './ThemeCustomizer';

interface ThemeGalleryProps {
  themes: Theme[];
  selectedThemeId: string;
  onSelectTheme: (id: string) => void;
  themeCustomization?: ThemeCustomization;
  onCustomizationChange?: (customization: ThemeCustomization) => void;
}

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'elegant', label: 'Elegan' },
  { id: 'modern', label: 'Modern' },
  { id: 'floral', label: 'Floral' },
  { id: 'rustic', label: 'Rustic' },
  { id: 'minimalist', label: 'Minimalis' },
];

export function ThemeGallery({ themes, selectedThemeId, onSelectTheme, themeCustomization, onCustomizationChange }: ThemeGalleryProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [previewTheme, setPreviewTheme] = useState<Theme | null>(null);

  const filteredThemes = activeCategory === 'all'
    ? themes
    : themes.filter(theme => theme.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-slide-up">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
          Pilih Tema Undangan
        </h1>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          Pilih tema yang sesuai dengan gaya acara Anda.
        </p>
      </div>

      {/* Theme Customizer - Show when theme is selected */}
      {selectedThemeId && onCustomizationChange && (
        <div className="animate-slide-up" style={{ animationDelay: '50ms' }}>
          <ThemeCustomizer
            themeId={selectedThemeId}
            customization={themeCustomization}
            onCustomizationChange={onCustomizationChange}
          />
        </div>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 animate-slide-up overflow-x-auto pb-2" style={{ animationDelay: '100ms' }}>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={activeCategory === category.id ? 'gold' : 'elegant'}
            size="sm"
            onClick={() => setActiveCategory(category.id)}
            className="flex-shrink-0"
          >
            {category.label}
          </Button>
        ))}
      </div>

      {/* Theme Grid */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredThemes.map((theme, index) => (
          <div key={theme.id} className="animate-scale-in" style={{ animationDelay: `${(index + 2) * 100}ms` }}>
            <ThemeCard
              theme={theme}
              isSelected={selectedThemeId === theme.id}
              onSelect={onSelectTheme}
              onPreview={setPreviewTheme}
            />
          </div>
        ))}
      </div>

      {/* Preview Dialog */}
      <Dialog open={!!previewTheme} onOpenChange={() => setPreviewTheme(null)}>
        <DialogContent className="max-w-4xl mx-4 sm:mx-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl sm:text-2xl">
              {previewTheme?.name}
            </DialogTitle>
          </DialogHeader>
          {previewTheme && (
            <div className="space-y-4">
              <div className="aspect-video overflow-hidden rounded-lg">
                <img
                  src={previewTheme.thumbnail}
                  alt={previewTheme.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-sm sm:text-base text-muted-foreground">{previewTheme.description}</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button
                  variant="gold"
                  className="flex-1"
                  onClick={() => {
                    onSelectTheme(previewTheme.id);
                    setPreviewTheme(null);
                  }}
                >
                  Pilih Tema Ini
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setPreviewTheme(null)}
                >
                  Tutup
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
