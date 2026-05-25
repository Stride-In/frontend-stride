# Stride Frontend Implementation Guide

Dokumen ini adalah panduan teknis untuk repository frontend Stride yang terpisah dari backend ini.

## Repository Boundary

Frontend harus dibuat di repository terpisah, misalnya:

```text
stride-frontend
```

Jangan menambahkan React, Next.js, Vite, UI assets, atau frontend build tooling ke repository backend `Stride`.

Frontend hanya boleh menggunakan backend lewat HTTP API:

```text
http://localhost:3000/api/v1
```

## Recommended Stack

Stack MVP yang direkomendasikan untuk Stride:

- React + Vite.
- TypeScript.
- Tailwind CSS.
- TanStack Query atau library sejenis untuk server state.
- React Hook Form + Zod untuk form validation.
- `clsx`, `tailwind-merge`, atau helper sejenis untuk variant styling reusable.

Keputusan ini dipilih agar delivery UI cepat, konsisten, responsive, dan tetap mudah dirawat saat flow mentee, mentor, dan admin mulai bertambah.

## Environment Variables

Untuk Vite:

```text
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

Untuk Next.js:

```text
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api/v1
```

Backend harus mengizinkan origin frontend melalui:

```text
FRONTEND_URL=http://localhost:5173
```

Sesuaikan port dengan dev server frontend yang digunakan.

## API Client Rules

Buat satu API client terpusat.

Tanggung jawab API client:

- Menambahkan base URL.
- Mengirim `Authorization: Bearer <accessToken>` jika user login.
- Mengirim credential/cookie jika backend memakai httpOnly refresh token.
- Menormalisasi response sukses dan error.
- Menangani expired session dengan UX yang jelas.

Response sukses backend:

```json
{
  "success": true,
  "data": {}
}
```

Response error backend:

```json
{
  "success": false,
  "message": "Readable error message"
}
```

Frontend tidak boleh membaca Prisma schema, mengimpor kode backend, atau memakai secret backend.

## Suggested Folder Structure

Contoh struktur untuk React/Vite:

```text
src/
  app/
    router.tsx
    providers.tsx
  components/
    ui/
    layout/
  features/
    auth/
    search/
    services/
    bookings/
    payments/
    mentor/
    reports/
    admin/
  lib/
    api-client.ts
    auth.ts
    formatters.ts
  types/
    api.ts
```

Struktur ini direkomendasikan sebagai baseline MVP, bukan sekadar contoh opsional.

Aturan praktis:

- Jangan menaruh banyak page, state, dan komponen dalam satu file entry seperti `main.tsx`.
- Folder `app` dipakai untuk bootstrap aplikasi, router, provider, dan global app wiring.
- Folder `components/ui` berisi reusable component generik seperti button, input, badge, card, modal, empty state, dan loading state.
- Folder `components/layout` berisi shell atau layout bersama seperti top navigation, dashboard shell, atau section wrapper.
- Folder `features` menjadi tempat page logic, hooks, component domain, dan integrasi API yang spesifik ke feature.
- Folder `lib` dipakai untuk API client, auth helper, formatter, constants shared, dan utilitas umum.
- Folder `types` dipakai untuk contract type bersama lintas feature.

Refactor dari prototype ke struktur ini sebaiknya dilakukan lebih awal sebelum integrasi backend makin banyak, supaya flow auth, booking, payment, dan report tidak menumpuk pada satu file pusat.

## Route Map

Suggested route map:

```text
/                         Search entry
/login                    Login
/signup                   Signup
/search                   Search results
/services/:serviceId      Service detail
/bookings/new/:serviceId  Create booking
/bookings                 My bookings
/bookings/:bookingId      Booking detail
/mentor                   Mentor dashboard
/mentor/profile           Mentor profile
/mentor/services          Mentor services
/mentor/bookings          Mentor booking requests
/mentor/reports/:bookingId/new
/admin/mentors            Mentor approvals
/admin/bookings           Booking operations
```

Admin routes bisa ditunda jika MVP operasional masih manual.

## Role-Based Access

Frontend boleh menyembunyikan menu berdasarkan role, tetapi backend tetap sumber otorisasi utama.

Rules:

- Guest hanya bisa melihat public pages, login, signup, search, dan service detail jika endpoint public tersedia.
- Mentee bisa membuat dan melihat booking miliknya.
- Mentor bisa mengelola profil, service, request, dan report miliknya.
- Admin bisa membuka halaman ops jika backend menyediakan role admin.

Jika backend mengembalikan `403`, tampilkan pesan akses ditolak dan arahkan user ke halaman yang sesuai.

## Booking Status Mapping

Gunakan mapping konsisten:

```ts
export const bookingStatusLabels = {
  pending_payment: "Menunggu pembayaran",
  paid_pending_mentor: "Menunggu konfirmasi mentor",
  accepted: "Sesi diterima",
  rejected: "Ditolak mentor",
  refund_pending: "Refund sedang diproses",
  refunded: "Refund selesai",
  report_submitted: "Laporan sudah dikirim",
  completed: "Sesi selesai",
  disputed: "Dalam peninjauan",
} as const;
```

Next action:

```ts
export const bookingNextActions = {
  pending_payment: "Lanjutkan pembayaran",
  paid_pending_mentor: "Tunggu mentor menerima request",
  accepted: "Buka meeting link saat sesi dimulai",
  rejected: "Tunggu proses refund atau buat booking baru",
  refund_pending: "Tunggu proses refund",
  refunded: "Booking sudah direfund",
  report_submitted: "Baca Digital Learning Report",
  completed: "Baca Digital Learning Report",
  disputed: "Tunggu peninjauan admin",
} as const;
```

## Forms

Gunakan validasi frontend untuk UX cepat, tetapi tetap percaya validasi backend sebagai final.

Form P0:

- Login.
- Signup.
- Mentor profile.
- Service create/edit.
- Booking create.
- Mentor accept booking dengan meeting link.
- Mentor reject booking.
- Learning Report submit.

Error field-level harus ditampilkan dekat input. Error global API ditampilkan di area atas form.

## Payment UX

Payment V1 mengikuti backend.

Jika backend memakai payment mock/manual:

- Tampilkan instruksi pembayaran.
- Tampilkan status `pending_payment`.
- Sediakan tombol cek status jika endpoint tersedia.

Jika backend mengembalikan payment URL:

- Redirect atau buka URL payment sesuai instruksi backend.
- Setelah user kembali, fetch ulang booking/payment status.

Frontend tidak boleh mengubah booking menjadi paid tanpa konfirmasi backend.

## Loading, Empty, Error States

Setiap halaman P0 wajib punya:

- Loading state saat request berjalan.
- Empty state saat data kosong.
- Error state saat API gagal.
- Retry action untuk request yang bisa diulang.

Contoh empty state:

- Search kosong: minta user mencoba keyword lain.
- Booking kosong: arahkan mentee ke search.
- Mentor service kosong: arahkan mentor membuat service pertama.
- Mentor request kosong: jelaskan belum ada request berbayar.

## Design Guidance

UI Stride harus terasa praktis, jelas, dan terpercaya.

Prioritas desain:

- Search terlihat dominan.
- Harga dan durasi mudah ditemukan.
- Status booking sangat jelas.
- CTA hanya satu yang utama per step.
- Mobile flow harus nyaman untuk booking cepat.
- Tailwind menjadi styling foundation utama untuk seluruh halaman MVP.
- Reusable primitive seperti `Button`, `Input`, `Textarea`, `Select`, `Badge`, dan `Card` harus dibuat lebih awal agar tidak terjadi class duplication liar.
- Design tokens utama seperti color, spacing, radius, shadow, dan typography harus didefinisikan konsisten melalui konfigurasi Tailwind.
- Utility class yang berulang perlu dipindahkan ke reusable component atau helper variant agar JSX tetap terbaca.

Hindari:

- Landing page panjang yang menghalangi search.
- Dashboard kompleks.
- UI seperti course platform penuh fitur.
- Klaim trust yang belum didukung data.
- Stylesheet global besar yang menduplikasi utility Tailwind tanpa alasan kuat.

## Integration Checklist

Sebelum frontend dianggap siap integrasi:

- API base URL bisa diganti via environment variable.
- Tailwind sudah terpasang dan menjadi jalur styling utama.
- Struktur folder minimal sudah dipisahkan ke `app`, `components`, `features`, `lib`, dan `types`.
- Login dan signup tersambung ke backend.
- Auth state bertahan sesuai mekanisme backend.
- Protected route membaca role user.
- Search membaca endpoint service listing.
- Service detail membaca endpoint detail.
- Booking create mengirim payload sesuai backend.
- Payment flow tidak melakukan state transition lokal yang palsu.
- Mentor accept/reject memanggil endpoint backend.
- Report submission memanggil endpoint backend.
- Error backend ditampilkan tanpa membocorkan detail internal.

## Definition of Done

Frontend MVP selesai jika core journey bisa dijalankan end-to-end dengan backend lokal:

```text
Signup -> Search -> Select Mentor -> Book -> Pay -> Mentor Accepts -> Session -> Learning Report
```

Minimal harus diuji dengan tiga skenario:

- Mentee berhasil membuat booking dan melihat report.
- Mentor berhasil menerima booking dan submit report.
- Mentor menolak booking dan mentee melihat status refund/rejected yang jelas.
