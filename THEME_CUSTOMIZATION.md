# Fitur Pemilihan dan Kustomisasi Tema

## 📋 Ringkasan

Proyek undangan digital Anda sekarang memiliki sistem tema yang fleksibel dengan kemampuan kustomisasi warna.

## 🎨 Tema yang Tersedia

### 1. **Elegant Gold** (ID: 1)
- **Deskripsi**: Tema mewah dengan sentuhan emas yang elegan
- **Kategori**: Elegant
- **Warna Default**:
  - Primary: `#D4AF37` (Gold)
  - Secondary: `#1a1a1a` (Dark)
  - Accent: `#F5E6D3` (Cream)
  - Background: `#FDFBF7` (Off-white)

### 2. **Garden Romance** (ID: 2) ✨ BARU
- **Deskripsi**: Tema romantis dengan nuansa taman bunga
- **Kategori**: Floral
- **Warna Default**:
  - Primary: `#059669` (Emerald)
  - Secondary: `#064e3b` (Dark Green)
  - Accent: `#d1fae5` (Light Green)
  - Background: `#FDFBF7` (Off-white)

## 🎯 Cara Menggunakan

### Memilih Tema
1. Login ke dashboard admin
2. Klik tab **"Tema"** di sidebar
3. Pilih tema yang diinginkan dari galeri
4. Tema akan otomatis tersimpan

### Kustomisasi Warna
1. Setelah memilih tema, panel **"Kustomisasi Tema"** akan muncul
2. Atur warna sesuai keinginan:
   - **Warna Utama**: Warna dominan (tombol, judul)
   - **Warna Sekunder**: Warna pendukung (teks, border)
   - **Warna Aksen**: Warna highlight (background card)
   - **Warna Latar**: Background utama
3. Lihat preview real-time di panel
4. Klik **"Reset"** untuk kembali ke warna default tema
5. Perubahan otomatis tersimpan

## 🔧 Struktur Teknis

### File Tema
```
src/themes/
├── BaseThemeProps.ts       # Interface untuk props tema
├── ElegantGold.tsx         # Tema Elegant Gold
├── GardenRomance.tsx       # Tema Garden Romance (BARU)
└── themeRegistry.ts        # Registry mapping tema
```

### Komponen Terkait
- `ThemeGallery.tsx`: Galeri pemilihan tema
- `ThemeCustomizer.tsx`: Panel kustomisasi warna
- `Invitation.tsx`: Halaman yang menampilkan tema

### Type Definitions
```typescript
interface ThemeCustomization {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
}
```

## 🚀 Menambah Tema Baru

1. **Buat file tema baru** di `src/themes/`:
```typescript
// src/themes/ModernMinimalist.tsx
import { BaseThemeProps } from './BaseThemeProps';

const ModernMinimalist: React.FC<BaseThemeProps> = ({ 
  settings, 
  guestName, 
  currentGuest, 
  onRSVPSubmit 
}) => {
  // Implementasi tema Anda
  return (
    <div>
      {/* Konten tema */}
    </div>
  );
};

export default ModernMinimalist;
```

2. **Daftarkan di registry**:
```typescript
// src/themes/themeRegistry.ts
import ModernMinimalist from './ModernMinimalist';

export const themeRegistry: Record<string, ThemeComponent> = {
  '1': ElegantGold,
  '2': GardenRomance,
  '3': ModernMinimalist, // BARU
  'default': ElegantGold
};
```

3. **Tambahkan warna default** di `ThemeCustomizer.tsx`:
```typescript
const defaultCustomizations: Record<string, ThemeCustomization> = {
  '1': { /* Elegant Gold */ },
  '2': { /* Garden Romance */ },
  '3': { // Modern Minimalist
    primaryColor: '#3b82f6',
    secondaryColor: '#1e293b',
    accentColor: '#dbeafe',
    backgroundColor: '#ffffff',
  },
};
```

4. **Update mockData** untuk menambahkan tema ke galeri:
```typescript
// src/data/mockData.ts
{
  id: '3',
  name: 'Modern Minimalist',
  description: 'Desain bersih dan modern',
  thumbnail: 'https://...',
  category: 'minimalist',
}
```

## 📝 Catatan Penting

- Kustomisasi warna tersimpan di database bersama dengan settings undangan
- Setiap tema memiliki warna default yang bisa di-reset kapan saja
- Tema diterapkan secara dinamis berdasarkan `selectedThemeId`
- Gunakan komponen yang sudah ada (MusicPlayer, FloatingElements, RSVPForm, dll) untuk konsistensi

## 🎨 Tips Desain

1. **Konsistensi Warna**: Pastikan warna yang dipilih kontras dan mudah dibaca
2. **Accessibility**: Perhatikan rasio kontras untuk aksesibilitas
3. **Brand Matching**: Sesuaikan warna dengan tema pernikahan
4. **Preview**: Selalu cek preview sebelum finalisasi

## 🐛 Troubleshooting

**Q: Tema tidak berubah setelah dipilih?**
A: Pastikan Anda sudah login dan memiliki invitation ID yang valid.

**Q: Warna kustom tidak muncul?**
A: Cek apakah `themeCustomization` sudah tersimpan di database. Lihat console untuk error.

**Q: Bagaimana cara menghapus kustomisasi?**
A: Klik tombol "Reset" di panel kustomisasi tema.

---

**Dibuat**: 2026-01-01  
**Versi**: 1.0.0
