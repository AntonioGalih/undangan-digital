import { useState } from 'react';
import { Palette, RotateCcw } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ThemeCustomization } from '@/types/invitation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ThemeCustomizerProps {
    themeId: string;
    customization?: ThemeCustomization;
    onCustomizationChange: (customization: ThemeCustomization) => void;
}

const defaultCustomizations: Record<string, ThemeCustomization> = {
    '1': { // Elegant Gold
        primaryColor: '#D4AF37',
        secondaryColor: '#1a1a1a',
        accentColor: '#F5E6D3',
        backgroundColor: '#FDFBF7',
    },
    '2': { // Garden Romance
        primaryColor: '#059669',
        secondaryColor: '#064e3b',
        accentColor: '#d1fae5',
        backgroundColor: '#FDFBF7',
    },
};

export function ThemeCustomizer({ themeId, customization, onCustomizationChange }: ThemeCustomizerProps) {
    const defaultColors = defaultCustomizations[themeId] || defaultCustomizations['1'];
    const [colors, setColors] = useState<ThemeCustomization>(customization || defaultColors);

    const handleColorChange = (key: keyof ThemeCustomization, value: string) => {
        const newColors = { ...colors, [key]: value };
        setColors(newColors);
        onCustomizationChange(newColors);
    };

    const handleReset = () => {
        setColors(defaultColors);
        onCustomizationChange(defaultColors);
    };

    return (
        <Card className="border-gold/20">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Palette className="w-5 h-5 text-gold" />
                        <CardTitle className="text-lg">Kustomisasi Tema</CardTitle>
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleReset}
                        className="gap-2"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </Button>
                </div>
                <CardDescription>
                    Sesuaikan warna tema sesuai keinginan Anda
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Primary Color */}
                    <div className="space-y-2">
                        <Label htmlFor="primaryColor" className="flex items-center gap-2">
                            <div
                                className="w-4 h-4 rounded border border-border"
                                style={{ backgroundColor: colors.primaryColor }}
                            />
                            Warna Utama
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                id="primaryColor"
                                type="color"
                                value={colors.primaryColor}
                                onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                                className="w-20 h-10 p-1 cursor-pointer"
                            />
                            <Input
                                type="text"
                                value={colors.primaryColor}
                                onChange={(e) => handleColorChange('primaryColor', e.target.value)}
                                className="flex-1 font-mono text-sm"
                                placeholder="#D4AF37"
                            />
                        </div>
                    </div>

                    {/* Secondary Color */}
                    <div className="space-y-2">
                        <Label htmlFor="secondaryColor" className="flex items-center gap-2">
                            <div
                                className="w-4 h-4 rounded border border-border"
                                style={{ backgroundColor: colors.secondaryColor }}
                            />
                            Warna Sekunder
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                id="secondaryColor"
                                type="color"
                                value={colors.secondaryColor}
                                onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                                className="w-20 h-10 p-1 cursor-pointer"
                            />
                            <Input
                                type="text"
                                value={colors.secondaryColor}
                                onChange={(e) => handleColorChange('secondaryColor', e.target.value)}
                                className="flex-1 font-mono text-sm"
                                placeholder="#1a1a1a"
                            />
                        </div>
                    </div>

                    {/* Accent Color */}
                    <div className="space-y-2">
                        <Label htmlFor="accentColor" className="flex items-center gap-2">
                            <div
                                className="w-4 h-4 rounded border border-border"
                                style={{ backgroundColor: colors.accentColor }}
                            />
                            Warna Aksen
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                id="accentColor"
                                type="color"
                                value={colors.accentColor}
                                onChange={(e) => handleColorChange('accentColor', e.target.value)}
                                className="w-20 h-10 p-1 cursor-pointer"
                            />
                            <Input
                                type="text"
                                value={colors.accentColor}
                                onChange={(e) => handleColorChange('accentColor', e.target.value)}
                                className="flex-1 font-mono text-sm"
                                placeholder="#F5E6D3"
                            />
                        </div>
                    </div>

                    {/* Background Color */}
                    <div className="space-y-2">
                        <Label htmlFor="backgroundColor" className="flex items-center gap-2">
                            <div
                                className="w-4 h-4 rounded border border-border"
                                style={{ backgroundColor: colors.backgroundColor }}
                            />
                            Warna Latar
                        </Label>
                        <div className="flex gap-2">
                            <Input
                                id="backgroundColor"
                                type="color"
                                value={colors.backgroundColor}
                                onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                                className="w-20 h-10 p-1 cursor-pointer"
                            />
                            <Input
                                type="text"
                                value={colors.backgroundColor}
                                onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                                className="flex-1 font-mono text-sm"
                                placeholder="#FDFBF7"
                            />
                        </div>
                    </div>
                </div>

                {/* Preview */}
                <div className="mt-6 p-4 rounded-lg border border-border">
                    <p className="text-sm font-medium mb-3">Preview Warna:</p>
                    <div
                        className="h-24 rounded-lg flex items-center justify-center text-white font-semibold shadow-md"
                        style={{
                            background: `linear-gradient(135deg, ${colors.primaryColor} 0%, ${colors.secondaryColor} 100%)`,
                        }}
                    >
                        <div
                            className="px-6 py-3 rounded-full"
                            style={{ backgroundColor: colors.accentColor }}
                        >
                            <span style={{ color: colors.secondaryColor }}>
                                {colors.primaryColor}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
                    💡 <strong>Tips:</strong> Warna akan diterapkan pada elemen-elemen utama tema seperti tombol, judul, dan aksen dekoratif.
                </div>
            </CardContent>
        </Card>
    );
}
