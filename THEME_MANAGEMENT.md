# Fitur Manajemen Tema

## Deskripsi
Fitur ini memungkinkan admin untuk mengelola tema undangan digital yang tersedia untuk user, dan user dapat memilih tema yang sesuai untuk undangan mereka.

## Fitur untuk Admin

### 1. Melihat Semua Tema
- Admin dapat melihat semua tema yang ada di database
- Tema ditampilkan dalam bentuk card dengan thumbnail, nama, kategori, dan deskripsi
- Badge status menunjukkan apakah tema aktif atau tidak

### 2. Menambah Tema Baru
Admin dapat menambahkan tema baru dengan mengisi:
- **Nama Tema** (wajib): Nama tema yang akan ditampilkan
- **Kategori** (wajib): Pilih dari dropdown (Elegan, Modern, Floral, Rustic, Minimalis)
- **Thumbnail**: 
  - Upload gambar langsung ke Supabase Storage
  - Atau masukkan URL gambar secara manual
- **Deskripsi** (wajib): Deskripsi singkat tentang tema
- **Status Aktif**: Checkbox untuk mengaktifkan/menonaktifkan tema

### 3. Mengedit Tema
- Klik tombol "Edit" pada card tema
- Semua field dapat diubah
- Thumbnail dapat diganti dengan upload gambar baru

### 4. Menghapus Tema
- Klik tombol hapus (ikon trash)
- Konfirmasi penghapusan akan muncul
- Tema akan dihapus dari database

## Fitur untuk User

### 1. Melihat Tema yang Tersedia
- User dapat melihat semua tema yang aktif (is_active = true)
- Tema ditampilkan dalam galeri dengan thumbnail dan deskripsi
- Filter berdasarkan kategori tersedia

### 2. Memilih Tema
- Klik pada card tema untuk memilih
- Tema yang dipilih akan diterapkan pada undangan
- Perubahan tema akan otomatis tersimpan

### 3. Preview Tema
- Klik tombol preview untuk melihat detail tema
- Modal akan menampilkan gambar besar dan deskripsi lengkap

## Database Schema

### Tabel: themes
```sql
CREATE TABLE public.themes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  category TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Row Level Security (RLS)
- **Public**: Dapat melihat tema yang aktif (is_active = true)
- **Admin**: Dapat mengelola semua tema (CRUD)

## Setup Database

### 1. Jalankan Migration Schema
Jalankan file SQL berikut di Supabase SQL Editor:
```bash
supabase_fix_schema.sql
```

### 2. Tambahkan Policy untuk Admin
```bash
supabase_themes_admin_policy.sql
```

### 3. Insert Tema Default
```bash
supabase_insert_default_themes.sql
```

### 4. Buat Bucket Storage (Opsional)
Jika ingin menggunakan fitur upload gambar:
1. Buka Supabase Dashboard → Storage
2. Buat bucket baru dengan nama: `theme-thumbnails`
3. Set bucket menjadi public
4. Atur policy untuk upload (admin only)

## Cara Menggunakan

### Untuk Admin:
1. Login sebagai admin
2. Klik menu "Tema" di sidebar
3. Klik tombol "Tambah Tema"
4. Isi semua field yang diperlukan
5. Upload thumbnail atau masukkan URL
6. Centang "Aktifkan tema" jika ingin tema langsung tersedia untuk user
7. Klik "Simpan Tema"

### Untuk User:
1. Login sebagai user
2. Klik menu "Tema" di sidebar
3. Pilih kategori tema (opsional)
4. Klik pada card tema untuk memilih
5. Tema akan otomatis diterapkan pada undangan

## Catatan Teknis

### Komponen yang Digunakan:
- `AdminThemeManager.tsx`: Komponen untuk admin mengelola tema
- `ThemeGallery.tsx`: Komponen untuk user memilih tema
- `ImageUpload.tsx`: Komponen untuk upload gambar thumbnail
- `adminService.ts`: Service untuk CRUD tema

### Kategori Tema yang Tersedia:
- elegant (Elegan)
- modern (Modern)
- floral (Floral)
- rustic (Rustic)
- minimalist (Minimalis)

### Validasi Form:
- Nama tema tidak boleh kosong
- Kategori harus dipilih
- Deskripsi tidak boleh kosong
- Tombol simpan akan disabled jika ada field yang kosong

## Troubleshooting

### Tema tidak muncul di halaman user
- Pastikan tema sudah diaktifkan (is_active = true)
- Cek RLS policy untuk tabel themes
- Pastikan user sudah login

### Gagal upload thumbnail
- Pastikan bucket `theme-thumbnails` sudah dibuat
- Cek policy bucket untuk upload
- Pastikan ukuran gambar tidak lebih dari 2MB

### Gagal menyimpan tema
- Pastikan user adalah admin (role = 'super_admin')
- Cek RLS policy untuk admin
- Lihat console browser untuk error detail
