# Panduan Setup Fitur Tema

## Langkah-langkah Setup

### 1. Setup Database
Jalankan script SQL berikut di Supabase SQL Editor:

1. Buka Supabase Dashboard
2. Pilih project Anda
3. Klik menu "SQL Editor" di sidebar
4. Buat query baru
5. Copy paste isi file `supabase_setup_themes_complete.sql`
6. Klik "Run" untuk menjalankan script

Script ini akan:
- Membuat tabel `themes` jika belum ada
- Setup RLS policy untuk public dan admin
- Insert 2 tema default (Elegant Gold dan Garden Romance)
- Membuat bucket storage `theme-thumbnails`
- Setup policy untuk upload/delete gambar

### 2. Verifikasi Setup

#### Cek Tabel Themes
```sql
SELECT * FROM public.themes;
```
Seharusnya ada 2 tema default.

#### Cek Storage Bucket
1. Buka menu "Storage" di Supabase Dashboard
2. Seharusnya ada bucket bernama `theme-thumbnails`
3. Bucket harus berstatus "Public"

### 3. Cara Menggunakan (Admin)

1. **Login sebagai Admin**
   - Pastikan user Anda memiliki role `super_admin`
   - Jika belum, jalankan:
   ```sql
   UPDATE user_profiles 
   SET role = 'super_admin' 
   WHERE email = 'email-anda@example.com';
   ```

2. **Akses Menu Tema**
   - Klik menu "Tema" di sidebar
   - Anda akan melihat halaman kelola tema

3. **Tambah Tema Baru**
   - Klik tombol "Tambah Tema"
   - Isi form:
     - Nama Tema (wajib)
     - Kategori (pilih dari dropdown)
     - Upload thumbnail atau masukkan URL
     - Deskripsi (wajib)
     - Centang "Aktifkan tema" untuk menampilkan ke user
   - Klik "Simpan Tema"

4. **Edit Tema**
   - Klik tombol "Edit" pada card tema
   - Ubah field yang diinginkan
   - Klik "Simpan Tema"

5. **Hapus Tema**
   - Klik tombol hapus (ikon trash)
   - Konfirmasi penghapusan

### 4. Cara Menggunakan (User)

1. **Login sebagai User**
   - Login dengan akun user biasa

2. **Pilih Tema**
   - Klik menu "Tema" di sidebar
   - Browse tema yang tersedia
   - Klik pada card tema untuk memilih
   - Tema akan otomatis diterapkan

3. **Filter Tema**
   - Gunakan tombol kategori untuk filter
   - Klik "Semua" untuk melihat semua tema

4. **Preview Tema**
   - Klik tombol preview untuk melihat detail
   - Modal akan menampilkan gambar besar dan deskripsi

## Troubleshooting

### Tema tidak muncul di halaman user
**Solusi:**
1. Pastikan tema sudah diaktifkan (is_active = true)
2. Cek RLS policy:
```sql
SELECT * FROM pg_policies WHERE tablename = 'themes';
```

### Gagal upload thumbnail
**Solusi:**
1. Pastikan bucket `theme-thumbnails` sudah dibuat
2. Pastikan bucket berstatus "Public"
3. Cek policy bucket di menu Storage → Policies
4. Pastikan ukuran gambar tidak lebih dari 2MB

### Error "permission denied"
**Solusi:**
1. Pastikan user adalah admin:
```sql
SELECT role FROM user_profiles WHERE id = auth.uid();
```
2. Jika bukan admin, update role:
```sql
UPDATE user_profiles 
SET role = 'super_admin' 
WHERE id = auth.uid();
```

### Tema tidak tersimpan
**Solusi:**
1. Buka console browser (F12)
2. Lihat tab "Console" untuk error detail
3. Pastikan semua field wajib sudah diisi
4. Cek koneksi internet

## Catatan Penting

- **Tema Default**: Jangan hapus tema dengan ID '1' dan '2' karena mungkin masih digunakan oleh user
- **Thumbnail**: Gunakan gambar dengan rasio 16:9 untuk hasil terbaik
- **Kategori**: Pastikan kategori tema sesuai dengan yang tersedia di filter
- **Status Aktif**: Hanya tema yang aktif yang akan ditampilkan ke user

## Support

Jika mengalami masalah, silakan:
1. Cek dokumentasi lengkap di `THEME_MANAGEMENT.md`
2. Lihat console browser untuk error detail
3. Cek Supabase logs di Dashboard → Logs
