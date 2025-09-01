# Product Requirements Document (PRD)
# Legal Resource Collective - Platform Berbagi Dokumen Hukum

## 1. Ringkasan Produk

**Nama Produk:** Legal Resource Collective  
**Versi:** 1.0  
**Tim:** Mahasiswa Teknik Informatika

### Deskripsi
Platform web untuk berbagi dan mengelola dokumen hukum, seperti Linktree tapi khusus untuk file-file hukum. Pengguna bisa melihat dan download dokumen, admin bisa upload dan kelola file.

## 2. Tujuan

- Memudahkan akses dokumen hukum untuk masyarakat
- Menyediakan dashboard admin untuk kelola file
- Belajar membuat aplikasi web full-stack

## 3. Pengguna

**Pengunjung:**
- Masyarakat yang butuh dokumen hukum
- Mahasiswa hukum

**Admin:**
- Pengelola yang upload dan atur dokumen

## 4. Fitur Utama

### 4.1 Halaman Publik
- Tampilan grid dokumen seperti Linktree
- Filter berdasarkan kategori (Employment, Business, Housing, dll)
- Download dokumen
- Share ke media sosial (Twitter, LinkedIn, Facebook, WhatsApp)
- Responsive design

### 4.2 Dashboard Admin
- Login admin (sederhana)
- Upload file dengan drag & drop
- Edit/hapus dokumen
- Toggle show/hide dokumen di halaman publik
- Lihat statistik (total file, download, dll)

### 4.3 Manajemen File
- Upload file PDF, DOC, DOCX
- Validasi ukuran file (max 10MB)
- Kategorisasi dokumen
- Preview file yang diupload

## 5. Teknologi

- **Frontend:** Next.js, React, Tailwind CSS
- **UI Components:** shadcn/ui
- **Storage:** Local storage (mock data)
- **Icons:** Lucide React

## 6. Halaman/Route

- `/` - Halaman publik (tampilan dokumen)
- `/admin` - Dashboard admin

## 7. Data Structure

\`\`\`javascript
{
  id: string,
  name: string,
  description: string,
  category: string,
  fileUrl: string,
  downloads: number,
  visible: boolean,
  createdAt: date
}
\`\`\`

## 8. Kategori Dokumen

- Employment Law (Hukum Ketenagakerjaan)
- Business Law (Hukum Bisnis)  
- Housing Law (Hukum Perumahan)
- Family Law (Hukum Keluarga)
- Consumer Law (Hukum Konsumen)
- Immigration Law (Hukum Imigrasi)

## 9. Fitur yang Sudah Dibuat

✅ Halaman publik dengan grid dokumen  
✅ Filter kategori  
✅ Dashboard admin dengan CRUD  
✅ Upload file dengan drag & drop  
✅ Toggle visibility dokumen  
✅ Social sharing  
✅ Responsive design  

## 10. Cara Penggunaan

### Untuk Pengunjung:
1. Buka website
2. Pilih kategori atau lihat semua
3. Klik download untuk ambil file
4. Share dokumen ke media sosial

### Untuk Admin:
1. Masuk ke `/admin`
2. Upload file baru dengan form
3. Edit/hapus dokumen yang ada
4. Toggle visibility untuk show/hide di publik

## 11. Kesimpulan

Aplikasi ini berhasil dibuat sebagai clone Linktree untuk dokumen hukum dengan fitur lengkap untuk pengelolaan file dan sharing. Cocok untuk tugas kuliah karena mendemonstrasikan kemampuan membuat aplikasi web dengan CRUD operations, file upload, dan responsive design.

---
*Dibuat untuk tugas kuliah Pengembangan Aplikasi Web*
