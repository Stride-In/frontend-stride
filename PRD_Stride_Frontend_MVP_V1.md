# PRD: Stride Frontend MVP V1

## 1. Product Summary

Frontend Stride adalah aplikasi web untuk marketplace 1-on-1 coaching yang membantu mentee menemukan mentor, membuat booking, membayar, mengikuti sesi eksternal, dan menerima Digital Learning Report.

Frontend harus dibuat di repository terpisah, misalnya `stride-frontend`. Repository backend ini hanya menjadi sumber kontrak API dan dokumentasi produk.

MVP frontend menggunakan `React + TypeScript + Tailwind CSS` agar delivery UI cepat, konsisten, responsive, dan mudah dikembangkan saat jumlah halaman bertambah.

## 2. MVP Goal

Membuat pengalaman web yang cukup jelas, cepat, dan terpercaya agar transaksi pertama Stride bisa terjadi end-to-end:

```text
Signup -> Search -> Select Mentor -> Book -> Pay -> Mentor Accepts -> Session -> Learning Report
```

MVP frontend tidak bertujuan membangun marketplace lengkap. Fokusnya adalah mengurangi friction pada first paid session.

## 3. Target Users

### Mentee

User yang punya masalah spesifik dan butuh bantuan cepat dari mentor praktisi.

Kebutuhan utama:

- Cepat menemukan service yang relevan.
- Memahami harga, durasi, outcome sesi, dan kredibilitas mentor.
- Booking tanpa proses panjang.
- Melihat status booking dengan jelas.
- Mengakses meeting link setelah mentor menerima booking.
- Membaca Digital Learning Report setelah sesi.

### Mentor

Praktisi yang menawarkan sesi coaching singkat.

Kebutuhan utama:

- Membuat profil mentor yang sederhana.
- Membuat service listing.
- Melihat request yang sudah dibayar.
- Accept atau reject request.
- Mengirim meeting link.
- Submit Digital Learning Report.

### Admin/Ops

Role internal untuk menjaga kualitas dan operasional MVP.

Kebutuhan utama:

- Review dan approve profil mentor.
- Melihat status booking dan payment.
- Membantu refund/dispute secara manual jika diperlukan.

## 4. Frontend Principles

- Core journey harus selalu lebih penting daripada fitur tambahan.
- UI harus menjelaskan status booking dan next action dengan sangat jelas.
- Mentee tidak boleh mengira booking sudah mentor-actionable sebelum payment confirmed.
- Mentor hanya melihat request yang sudah dibayar sebagai request yang perlu ditindaklanjuti.
- Meeting terjadi di luar aplikasi melalui link seperti Google Meet atau Zoom.
- Digital Learning Report adalah penutup resmi sesi MVP.
- Tidak ada in-app chat, in-app video, calendar sync, subscription, boosted listing, atau analytics kompleks di V1.
- Tailwind CSS menjadi styling foundation utama, bukan CSS framework tambahan opsional.
- Komponen UI harus dibangun dari utility classes Tailwind dan reusable component kecil agar konsisten di semua role dan halaman.
- Styling custom diperbolehkan seperlunya untuk token brand, tetapi hindari stylesheet besar yang menduplikasi utility Tailwind.

## 5. Required Pages

### Public Pages

#### Home/Search Entry

Tujuan:

- Menjelaskan secara singkat apa itu Stride.
- Membawa user langsung ke search.

Komponen utama:

- Search input untuk skill atau masalah.
- Suggested keywords, misalnya `Next.js Authentication`, `Express.js PostgreSQL`, `React portfolio review`.
- CTA login/signup.

#### Search Results

Tujuan:

- Menampilkan service mentor yang relevan.

Komponen utama:

- Search input yang bisa diedit.
- List service cards.
- Filter sederhana untuk category, price range, dan duration jika backend sudah mendukung.
- Empty state saat tidak ada hasil.

Service card minimal menampilkan:

- Judul service.
- Nama mentor.
- Skill/category.
- Harga.
- Durasi.
- Rating sederhana jika tersedia.
- Short description.
- Status mentor approved.

#### Service Detail

Tujuan:

- Membantu mentee yakin sebelum booking.

Komponen utama:

- Judul service.
- Mentor summary.
- Deskripsi sesi.
- Skill yang dibahas.
- Harga dan durasi.
- Ekspektasi output sesi.
- CTA `Book Session`.

### Auth Pages

#### Login

Komponen utama:

- Email.
- Password.
- Error state.
- Link ke signup.

#### Signup

Komponen utama:

- Name.
- Email.
- Password.
- Role selection: mentee atau mentor.
- Untuk mentor, arahkan ke onboarding profil setelah signup.

### Mentee Pages

#### Create Booking

Tujuan:

- Mengubah service detail menjadi booking request.

Komponen utama:

- Ringkasan service.
- Pilihan jadwal manual, mengikuti kemampuan backend MVP.
- Problem notes dari mentee.
- Konfirmasi harga.
- CTA lanjut payment.

Validasi:

- Problem notes wajib.
- Jadwal wajib jika backend membutuhkan schedule.
- Mentee tidak bisa booking service miliknya sendiri jika role mentor juga tersedia pada akun yang sama.

#### Payment Confirmation

Tujuan:

- Mengarahkan mentee menyelesaikan pembayaran.

Komponen utama:

- Ringkasan booking.
- Payment status.
- Provider reference jika tersedia.
- CTA sesuai mode payment backend.

Catatan MVP:

- Jika payment masih mock/manual, frontend cukup menampilkan instruksi dan status.
- Jika gateway seperti Midtrans atau Xendit dipilih, frontend mengikuti payment URL atau token dari backend.

#### My Bookings

Tujuan:

- Menjadi pusat status semua booking mentee.

Komponen utama:

- List booking.
- Status badge.
- Next action.
- Link ke detail booking.

Status yang harus dipahami frontend:

```text
pending_payment
paid_pending_mentor
accepted
rejected
refund_pending
refunded
report_submitted
completed
disputed
```

#### Booking Detail

Tujuan:

- Menampilkan satu sumber kebenaran untuk progress sesi.

Komponen utama:

- Timeline status.
- Detail service dan mentor.
- Problem notes.
- Payment status.
- Meeting link jika status sudah accepted.
- Rejection/refund info jika ditolak.
- Learning Report jika sudah tersedia.

### Mentor Pages

#### Mentor Onboarding/Profile

Tujuan:

- Membuat profil mentor untuk proses approval.

Komponen utama:

- Display name.
- Bio.
- Skills.
- Experience summary.
- Social/proof links opsional.
- Submit for review.
- Approval status.

#### Mentor Services

Tujuan:

- Mentor membuat dan mengelola service listing.

Komponen utama:

- List service milik mentor.
- Create/edit service.
- Active/inactive status jika backend mendukung.

Service fields minimal:

- Title.
- Description.
- Category/skills.
- Price.
- Duration.
- Expected outcome.

#### Mentor Booking Requests

Tujuan:

- Mentor menangani request yang sudah dibayar.

Komponen utama:

- List booking dengan status `paid_pending_mentor` dan status lain yang relevan.
- Detail problem notes.
- Accept dengan meeting link.
- Reject dengan alasan singkat jika backend mendukung.

#### Submit Learning Report

Tujuan:

- Mentor menutup sesi dengan laporan belajar.

Komponen utama:

- Booking summary.
- Problems discussed.
- Solution/feedback given.
- Next steps.
- Submit report.

### Admin/Ops Pages

Admin frontend boleh dibuat minimal atau ditunda jika ops masih dilakukan manual.

Jika dibuat, halaman minimal:

- Mentor approval queue.
- Booking/payment operational list.
- Booking detail untuk melihat status dan membantu refund/dispute manual.

## 6. Navigation

### Public

- Home/Search.
- Login.
- Signup.

### Mentee

- Search.
- My Bookings.
- Account.

### Mentor

- Dashboard.
- Profile.
- Services.
- Booking Requests.

### Admin

- Mentor Approvals.
- Bookings.
- Payments.

## 7. State and UX Copy Guidance

Frontend harus mengubah status backend menjadi bahasa yang jelas.

```text
pending_payment        -> Menunggu pembayaran
paid_pending_mentor    -> Menunggu konfirmasi mentor
accepted               -> Sesi diterima
rejected               -> Ditolak mentor
refund_pending         -> Refund sedang diproses
refunded               -> Refund selesai
report_submitted       -> Laporan sudah dikirim
completed              -> Sesi selesai
disputed               -> Dalam peninjauan
```

Next action contoh:

- `pending_payment`: lanjutkan pembayaran.
- `paid_pending_mentor`: tunggu mentor menerima request.
- `accepted`: buka meeting link pada waktu sesi.
- `rejected`: tunggu proses refund atau buat booking baru.
- `completed`: baca Digital Learning Report.

## 8. API Integration Scope

Frontend hanya berkomunikasi dengan backend melalui HTTP API:

```text
/api/v1
```

Route group yang diharapkan:

- `/auth`
- `/mentors`
- `/services`
- `/bookings`
- `/payments`
- `/reports`
- `/admin`

Response sukses:

```json
{
  "success": true,
  "data": {}
}
```

Response error:

```json
{
  "success": false,
  "message": "Readable error message"
}
```

Auth header:

```text
Authorization: Bearer <accessToken>
```

Refresh token, jika digunakan, harus ditangani sebagai httpOnly cookie dari backend.

## 9. Non-Functional Requirements

- Responsive untuk mobile dan desktop.
- Search dan booking flow harus nyaman digunakan di mobile.
- Loading, empty, error, and success states wajib ada pada flow P0.
- Form validation dilakukan di frontend dan tetap divalidasi ulang oleh backend.
- Jangan menyimpan access token di tempat yang mudah bocor jika arsitektur auth final memilih cookie-based auth.
- Jangan menampilkan secret, internal payment payload, stack trace, atau data user lain.
- UI harus tetap usable saat API lambat atau payment status belum berubah.
- Tailwind CSS harus dikonfigurasi sebagai styling system utama frontend MVP.
- Desain harus memakai spacing scale, typography scale, color tokens, dan state styles yang konsisten melalui konfigurasi Tailwind.
- Utility class yang berulang harus diekstrak menjadi reusable component atau helper variant agar JSX tetap terbaca.
- Hindari ketergantungan pada CSS kustom global yang besar kecuali untuk base reset, token, atau kebutuhan yang memang tidak efisien ditulis langsung dengan Tailwind.

## 10. Frontend UI System

Frontend MVP harus memiliki UI system ringan berbasis Tailwind agar pengalaman terasa konsisten antara public pages, mentee flow, mentor workspace, dan admin ops.

Prinsip UI system:

- Gunakan Tailwind utility classes sebagai default styling path.
- Definisikan design tokens utama melalui konfigurasi Tailwind untuk warna brand, background, border, radius, spacing, shadow, dan typography.
- Buat reusable component minimum untuk elemen yang sering dipakai seperti button, input, badge, card, empty state, status state, dan section header.
- Variasi visual harus mengikuti semantic intent yang jelas, misalnya `primary`, `secondary`, `outline`, `danger`, `success`, bukan hardcoded class acak per halaman.
- Status booking harus memiliki treatment visual yang konsisten di list, detail, dan dashboard.
- Mobile-first layout wajib menjadi default cara membangun halaman.

Komponen dasar minimum:

- `Button`
- `Input`
- `Textarea`
- `Select`
- `Badge`
- `Card`
- `Page Section Header`
- `Empty State`
- `Error State`
- `Loading Skeleton` atau placeholder loading ringan

Panduan visual:

- Tampilan harus terasa clean, credible, dan focused.
- Hindari gaya visual yang terlalu dekoratif, card-heavy, atau marketing-like untuk halaman app utama.
- CTA utama harus selalu paling menonjol dalam satu screen.
- Gunakan icon hanya saat membantu scanning atau menjelaskan aksi.
- Contrast, hover state, focus state, dan disabled state harus jelas.

## 11. Frontend Code Organization

Struktur folder frontend harus mendukung pertumbuhan MVP dari mockup menjadi aplikasi yang benar-benar terhubung ke backend.

Prinsip organisasi kode:

- Hindari menaruh banyak halaman, state, dan komponen dalam satu file besar.
- Pisahkan kode berdasarkan feature utama agar flow seperti auth, search, booking, payment, dan report mudah dikembangkan.
- Bedakan dengan jelas reusable UI component, layout component, feature logic, dan utilitas umum.
- Struktur harus memudahkan integrasi Tailwind, API client, form validation, dan role-based pages tanpa membuat file pusat menjadi terlalu padat.

Struktur minimum yang direkomendasikan:

```text
src/
  app/
  components/
    ui/
    layout/
  features/
    auth/
    search/
    services/
    bookings/
    payments/
    reports/
    mentor/
    admin/
  lib/
  types/
```

Catatan implementasi:

- Struktur saat prototype masih boleh sederhana, tetapi sebelum integrasi MVP penuh, halaman dan komponen harus mulai dipisahkan dari entry file utama.
- Folder `features` menjadi tempat utama untuk page logic, hooks, state lokal feature, dan API calls yang spesifik ke domain tersebut.
- Folder `components/ui` hanya berisi komponen reusable generik, bukan komponen yang terikat kuat ke satu feature.
- Folder `lib` dipakai untuk API client, helper umum, formatter, dan utilitas shared lain.
- Folder `app` dipakai untuk router, provider, dan bootstrap aplikasi.

## 12. Analytics Events

Jika analytics tersedia, track event berikut:

- `signup_started`
- `signup_completed`
- `search_submitted`
- `service_viewed`
- `booking_started`
- `booking_created`
- `payment_started`
- `payment_confirmed`
- `mentor_booking_accepted`
- `mentor_booking_rejected`
- `learning_report_submitted`
- `learning_report_viewed`

## 13. Out of Scope

- In-app chat.
- In-app video call.
- Calendar sync.
- Mentor availability calendar kompleks.
- Multi-session package.
- Subscription.
- Boosted listing.
- Certification.
- Complex review/ranking.
- Complex admin analytics.

## 14. MVP Acceptance Criteria

Frontend MVP dianggap selesai jika:

- Mentee bisa signup/login.
- Mentee bisa search service.
- Mentee bisa melihat detail service.
- Mentee bisa membuat booking.
- Mentee bisa menyelesaikan atau mengkonfirmasi payment sesuai mode backend.
- Mentee bisa melihat status booking dan meeting link.
- Mentor bisa signup/login.
- Mentor bisa membuat profil.
- Mentor bisa membuat service.
- Mentor bisa melihat paid booking request.
- Mentor bisa accept dengan meeting link atau reject.
- Mentor bisa submit Digital Learning Report.
- Mentee bisa membaca Digital Learning Report.
- Semua halaman P0 memiliki loading, empty, error, dan success state yang layak.
- Semua halaman P0 dibangun dengan Tailwind CSS sebagai styling foundation utama.
- Komponen dasar seperti button, input, badge, dan card sudah reusable dan konsisten di seluruh flow MVP.
- Struktur folder sudah dipisahkan minimal ke area `app`, `components`, `features`, `lib`, dan `types`, sehingga pengembangan lanjutan tidak bertumpu pada satu file utama.
