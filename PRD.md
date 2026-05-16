# PRD — Project Requirements Document

## 1. Overview

Industri pariwisata modern membutuhkan platform digital yang bukan hanya mampu menampilkan destinasi wisata, tetapi juga mampu membangun pengalaman eksplorasi yang imersif, editorial, dan terintegrasi dengan sistem booking modern. Banyak UMKM/PT pariwisata masih mengandalkan proses manual atau website statis yang sulit dikelola, tidak SEO-friendly, tidak mobile-first, dan tidak memiliki integrasi transaksi yang baik.

Aplikasi **Wandera** hadir sebagai platform **Luxury Travel Commerce & Editorial Platform** yang menggabungkan:

* katalog destinasi wisata premium,
* sistem booking modern,
* payment gateway,
* dashboard pengguna,
* sistem manajemen konten internal (CMS),
* article/journal SEO,
* serta pengalaman visual cinematic yang mobile-first.

Secara teknis, aplikasi dibangun menggunakan arsitektur modern berbasis **Next.js App Router** dengan pendekatan **Hybrid Rendering (Server + Client Components)** untuk memaksimalkan performa, SEO, dan pengalaman pengguna. Sistem menerapkan **Feature-First Architecture**, pemisahan tegas antara UI dan business logic, validasi input ketat menggunakan **Zod**, autentikasi modern menggunakan **Better Auth**, serta integrasi media storage dan payment gateway yang scalable untuk kebutuhan industri pariwisata digital.

---

## 2. Requirements

* **Manajemen Akses (Role-Based):**
  Sistem mendukung beberapa role internal:

  * **Super Admin** → kontrol penuh sistem.
  * **Admin** → mengelola konten wisata, artikel, booking, dan media.
  * **Customer/User** → melakukan booking, wishlist, dan melihat histori perjalanan.

* **CMS Internal untuk Konten Wisata & Artikel:**
  Sistem wajib menyediakan dashboard CRUD internal untuk:

  * destinasi wisata,
  * artikel SEO,
  * galeri media,
  * itinerary,
  * pricing,
  * availability,
  * metadata SEO,
    tanpa membutuhkan headless CMS eksternal.

* **Booking & Payment System:**
  Sistem wajib mendukung:

  * full payment,
  * deposit payment,
  * partial payment,
    menggunakan integrasi **Midtrans** dengan validasi transaksi dan webhook server-side.

* **Multilingual Support (EN/ID):**
  Sistem mendukung bahasa Indonesia dan Inggris secara penuh untuk:

  * UI,
  * destinasi,
  * artikel,
  * metadata SEO.

  Konten bilingual disimpan manual untuk menjaga kualitas editorial dan SEO.

* **SEO & Editorial Optimization:**
  Sistem wajib:

  * SEO-friendly,
  * mendukung metadata dinamis,
  * sitemap,
  * OpenGraph,
  * slug SEO,
  * article indexing,
  * image optimization,
  * dan struktur halaman server-rendered.

* **Media Management:**
  Sistem mendukung upload dan manajemen:

  * image gallery,
  * thumbnail,
  * cover image,
  * embedded/unlisted video.

  Penyimpanan image menggunakan object storage scalable.

* **Standar Industri (Scalable Architecture & Security):**
  Sistem wajib:

  * type-safe,
  * modular,
  * maintainable,
  * mobile-first,
  * responsive,
  * feature-first,
  * memisahkan UI dan logic,
  * menerapkan validasi input server-side menggunakan Zod pada seluruh endpoint.

* **Deployment & Infrastruktur:**
  Aplikasi dideploy menggunakan:

  * VPS Linux,
  * Docker,
  * reverse proxy,
  * environment isolation,
  * HTTPS,
  * containerized deployment.

---

## 3. Core Features

### Public Marketing Website

* Landing page cinematic.
* Featured destinations.
* Featured journal/articles.
* Search & filtering.
* Responsive immersive UI.

---

### Destination Management

* Destination listing.
* Destination detail.
* Gallery image/video.
* Dynamic itinerary.
* Pricing.
* Availability.
* SEO metadata.
* Related destination.

---

### Booking System

* Traveler form.
* Traveler count.
* Booking wizard.
* Deposit/full payment.
* Booking history.
* Booking status lifecycle.

---

### Payment Gateway Integration

* Midtrans integration.
* QRIS.
* Bank transfer.
* E-wallet.
* Webhook verification.
* Payment status synchronization.

---

### User Dashboard

* Booking history.
* Wishlist.
* Profile settings.
* Booking detail.

---

### Wishlist System

* Save destination.
* Remove wishlist.
* Quick access.

---

### SEO Journal / Articles

* SEO article publishing.
* Rich text editor.
* Category & tags.
* SEO metadata.
* Dynamic slug routing.

---

### Internal Admin CMS

* Destination CRUD.
* Article CRUD.
* Booking management.
* Media management.
* User management.
* SEO metadata management.

---

### Media Management

* Upload image.
* Embedded video.
* Media categorization.
* Alt text management.

---

### Security & Validation

1. **Server-Side Validation:**
   Semua payload API wajib divalidasi menggunakan Zod sebelum business logic dijalankan.

2. **Payment Verification:**
   Validasi payment dilakukan server-side menggunakan webhook Midtrans.

3. **Authentication & Session Security:**
   Menggunakan Better Auth dengan secure session handling.

4. **Separation of Concerns:**
   Client Component hanya menangani UI dan interaksi. Business logic dan database dijalankan di Server Actions atau Route Handlers.

5. **Protected Admin Routes:**
   Dashboard admin wajib dilindungi autentikasi dan role validation.

---

## 4. User Flow

### Skenario Pengunjung (Exploring Destination)

1. Pengunjung membuka landing page.
2. Pengunjung mencari destinasi atau artikel.
3. Pengunjung membuka halaman detail destinasi.
4. Pengunjung melihat itinerary, media, pricing, dan availability.
5. Pengunjung melakukan booking atau menyimpan wishlist.

---

### Skenario Booking

1. User memilih destinasi.
2. User memilih tanggal & jumlah traveler.
3. User mengisi data traveler.
4. User memilih metode pembayaran:

   * deposit,
   * partial,
   * full payment.
5. Sistem membuat transaksi Midtrans.
6. User menyelesaikan pembayaran.
7. Webhook Midtrans memperbarui status booking.
8. User menerima konfirmasi booking.

---

### Skenario Admin

1. Admin login ke dashboard.
2. Admin mengelola destination/article/media.
3. Admin mengatur pricing dan availability.
4. Admin memonitor booking & payment.
5. Admin memperbarui konten SEO.

---

## 5. Architecture

Aplikasi menggunakan arsitektur modern berbasis:

* Next.js App Router,
* Hybrid Rendering,
* Feature-First Architecture,
* Separation of Concerns,
* Server-First Rendering.

Business logic, payment verification, database access, dan validation dilakukan di server untuk menjaga keamanan dan integritas data.

```mermaid
sequenceDiagram
    participant U as User Browser
    participant FE as Frontend (Next.js)
    participant BE as Backend (Server Actions/API)
    participant DB as PostgreSQL
    participant MP as Midtrans

    U->>FE: Open Destination Page
    FE->>BE: Fetch Destination Data
    BE->>DB: Query Destination
    DB-->>BE: Destination Data
    BE-->>FE: Render Server Component

    U->>FE: Start Booking
    FE->>BE: Submit Booking Data

    BE->>BE: Validate Payload (Zod)
    BE->>DB: Create Booking Draft
    BE->>MP: Generate Payment Transaction

    MP-->>BE: Payment Token
    BE-->>FE: Return Payment Session

    U->>MP: Complete Payment

    MP->>BE: Webhook Notification
    BE->>BE: Verify Signature
    BE->>DB: Update Booking Status

    BE-->>U: Booking Confirmation
```

---

## 6. Database Schema

### Deskripsi Tabel

* **Users** → data akun customer/admin.
* **Destinations** → data wisata.
* **DestinationImages** → gallery wisata.
* **Articles** → SEO article/journal.
* **Bookings** → data booking.
* **Payments** → histori pembayaran.
* **Wishlists** → wishlist user.
* **MediaAssets** → penyimpanan media.
* **Reviews** → ulasan pengguna.

| Tabel        | Kolom         | Tipe Data | Deskripsi                |
| ------------ | ------------- | --------- | ------------------------ |
| Users        | id            | String    | ID user                  |
|              | email         | String    | Email login              |
|              | role          | Enum      | SUPER_ADMIN, ADMIN, USER |
| Destinations | id            | String    | ID destinasi             |
|              | slug          | String    | SEO slug                 |
|              | title_en      | String    | Judul EN                 |
|              | title_id      | String    | Judul ID                 |
|              | price         | Decimal   | Harga wisata             |
|              | availability  | Integer   | Slot tersedia            |
| Articles     | id            | String    | ID artikel               |
|              | slug          | String    | SEO slug                 |
|              | title_en      | String    | Judul EN                 |
|              | title_id      | String    | Judul ID                 |
| Bookings     | id            | String    | ID booking               |
|              | userId        | FK        | Relasi user              |
|              | destinationId | FK        | Relasi destinasi         |
|              | bookingStatus | Enum      | Status booking           |
| Payments     | id            | String    | ID payment               |
|              | bookingId     | FK        | Relasi booking           |
|              | paymentStatus | Enum      | Status pembayaran        |
| Wishlists    | id            | String    | ID wishlist              |
|              | userId        | FK        | Relasi user              |
|              | destinationId | FK        | Relasi destinasi         |

```mermaid
erDiagram
    Users ||--o{ Bookings : "membuat"
    Users ||--o{ Wishlists : "menyimpan"
    Destinations ||--o{ Bookings : "dibooking"
    Destinations ||--o{ DestinationImages : "memiliki"
    Destinations ||--o{ Reviews : "memiliki"
    Bookings ||--o{ Payments : "memiliki"

    Users {
        string id PK
        string email
        string role
    }

    Destinations {
        string id PK
        string slug
        string title_en
        string title_id
    }

    Bookings {
        string id PK
        string userId FK
        string destinationId FK
        string bookingStatus
    }

    Payments {
        string id PK
        string bookingId FK
        string paymentStatus
    }
```

---

## 7. Tech Stack

Berdasarkan kebutuhan scalability, SEO, media management, booking flow, dan maintainability, stack yang direkomendasikan adalah:

* **Frontend:** Next.js App Router + TypeScript + Tailwind CSS v4.
* **UI Library:** shadcn/ui + Lucide Icons.
* **Motion & Interaction:** Framer Motion.
* **Database:** PostgreSQL.
* **ORM:** Prisma ORM.
* **Authentication:** Better Auth.
* **Validation:** Zod.
* **Forms:** React Hook Form.
* **State Management:** Zustand.
* **Storage:** Cloudflare R2.
* **Payment Gateway:** Midtrans.
* **Rich Text Editor:** Tiptap.
* **Deployment:** VPS Linux + Docker + Nginx.
* **Package Manager:** pnpm.

---

## 8. Folder Structure

```txt
app/
│
├── (marketing)/
├── dashboard/
├── admin/
├── api/
│
components/
│
├── ui/
├── shared/
├── layout/
└── motion/
│
features/
│
├── auth/
├── booking/
├── destinations/
├── articles/
├── media/
├── payment/
├── reviews/
├── search/
└── admin/
│
server/
│
├── auth/
├── db/
├── payment/
├── storage/
├── actions/
└── repositories/
│
lib/
│
├── validations/
├── formatters/
├── i18n/
├── seo/
└── utils/
│
store/
types/
styles/
prisma/
public/
```
