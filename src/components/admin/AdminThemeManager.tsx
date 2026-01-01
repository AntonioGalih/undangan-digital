import { useState, useEffect } from 'react';
import { Theme, getThemes, createTheme, updateTheme, deleteTheme } from '@/services/adminService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { toast } from 'sonner';
import { ImageUpload } from '@/components/ImageUpload';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function AdminThemeManager() {
    const [themes, setThemes] = useState<Theme[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentTheme, setCurrentTheme] = useState<Partial<Theme>>({});

    useEffect(() => {
        loadThemes();
    }, []);

    const loadThemes = async () => {
        setLoading(true);
        try {
            const data = await getThemes();
            setThemes(data);
        } catch (error) {
            toast.error('Gagal memuat tema');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            if (currentTheme.id) {
                await updateTheme(currentTheme.id, currentTheme);
                toast.success('Tema berhasil diperbarui');
            } else {
                await createTheme(currentTheme as any);
                toast.success('Tema berhasil dibuat');
            }
            setIsEditing(false);
            setCurrentTheme({});
            loadThemes();
        } catch (error) {
            toast.error('Gagal menyimpan tema');
            console.error(error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Apakah Anda yakin ingin menghapus tema ini?')) return;
        try {
            await deleteTheme(id);
            toast.success('Tema berhasil dihapus');
            loadThemes();
        } catch (error) {
            toast.error('Gagal menghapus tema');
        }
    };

    if (isEditing) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold font-display">{currentTheme.id ? 'Edit Tema' : 'Tambah Tema Baru'}</h2>
                    <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="mr-2 h-4 w-4" /> Batal</Button>
                </div>

                <Card>
                    <CardContent className="space-y-4 pt-6">
                        <div className="grid gap-2">
                            <Label>Nama Tema *</Label>
                            <Input
                                value={currentTheme.name || ''}
                                onChange={e => setCurrentTheme({ ...currentTheme, name: e.target.value })}
                                placeholder="Contoh: Elegant Gold"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>Kategori *</Label>
                            <Select
                                value={currentTheme.category || ''}
                                onValueChange={(value) => setCurrentTheme({ ...currentTheme, category: value })}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="elegant">Elegan</SelectItem>
                                    <SelectItem value="modern">Modern</SelectItem>
                                    <SelectItem value="floral">Floral</SelectItem>
                                    <SelectItem value="rustic">Rustic</SelectItem>
                                    <SelectItem value="minimalist">Minimalis</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label>Thumbnail Tema</Label>
                            <ImageUpload
                                bucket="theme-thumbnails"
                                path={`themes/${currentTheme.id || 'new'}`}
                                currentImage={currentTheme.thumbnail_url}
                                onUpload={(url) => setCurrentTheme({ ...currentTheme, thumbnail_url: url })}
                                onDelete={() => setCurrentTheme({ ...currentTheme, thumbnail_url: '' })}
                                label="Upload Thumbnail Tema"
                            />
                            <p className="text-xs text-muted-foreground">
                                Atau masukkan URL gambar secara manual:
                            </p>
                            <Input
                                value={currentTheme.thumbnail_url || ''}
                                onChange={e => setCurrentTheme({ ...currentTheme, thumbnail_url: e.target.value })}
                                placeholder="https://..."
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label>Deskripsi *</Label>
                            <Textarea
                                value={currentTheme.description || ''}
                                onChange={e => setCurrentTheme({ ...currentTheme, description: e.target.value })}
                                placeholder="Deskripsi singkat tema..."
                                rows={3}
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={currentTheme.is_active !== false}
                                    onChange={e => setCurrentTheme({ ...currentTheme, is_active: e.target.checked })}
                                    className="rounded border-gray-300"
                                />
                                Aktifkan tema (tampilkan ke user)
                            </Label>
                        </div>

                        <Button
                            onClick={handleSave}
                            className="w-full bg-gold text-white hover:bg-gold-dark mt-4"
                            disabled={!currentTheme.name || !currentTheme.category || !currentTheme.description}
                        >
                            <Save className="mr-2 h-4 w-4" /> Simpan Tema
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold font-display text-gold">Kelola Tema</h2>
                    <p className="text-muted-foreground">Tambah atau edit template undangan.</p>
                </div>
                <Button onClick={() => { setCurrentTheme({}); setIsEditing(true); }} className="bg-gold text-white hover:bg-gold-dark">
                    <Plus className="mr-2 h-4 w-4" /> Tambah Tema
                </Button>
            </div>

            {loading ? (
                <p>Memuat...</p>
            ) : themes.length === 0 ? (
                <Card className="p-8 text-center">
                    <p className="text-muted-foreground mb-4">Belum ada tema. Tambahkan tema pertama Anda!</p>
                    <Button onClick={() => { setCurrentTheme({}); setIsEditing(true); }} className="bg-gold text-white hover:bg-gold-dark">
                        <Plus className="mr-2 h-4 w-4" /> Tambah Tema
                    </Button>
                </Card>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {themes.map(theme => (
                        <Card key={theme.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-video w-full bg-gray-100 relative">
                                {theme.thumbnail_url ? (
                                    <img src={theme.thumbnail_url} alt={theme.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                                )}
                                {!theme.is_active && (
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">Non-Aktif</div>
                                )}
                                {theme.is_active && (
                                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">Aktif</div>
                                )}
                            </div>
                            <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <h3 className="font-semibold text-lg">{theme.name}</h3>
                                    <span className="text-xs bg-gold/10 text-gold px-2 py-1 rounded-full capitalize">
                                        {theme.category}
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{theme.description}</p>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="flex-1" onClick={() => { setCurrentTheme(theme); setIsEditing(true); }}>
                                        <Edit className="h-4 w-4 mr-1" /> Edit
                                    </Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleDelete(theme.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
