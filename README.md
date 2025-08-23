This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Technical Questions

### a. Pemahaman tentang Props dengan TypeScript

Props (Properties) dalam TypeScript adalah cara untuk mendefinisikan tipe data yang dapat diteruskan ke komponen React. Berikut beberapa poin penting:

1. **Type Safety**: TypeScript memastikan tipe data yang dikirim ke komponen sesuai dengan yang didefinisikan
2. **Dokumentasi Otomatis**: Mendefinisikan tipe props membantu memahami struktur data yang dibutuhkan komponen
3. **Error Detection**: Menemukan error di waktu kompilasi bukan runtime
4. **Auto-completion**: IDE dapat memberikan saran properti yang tersedia

Contoh implementasi:
```typescript
interface UserProps {
  name: string;
  age: number;
  isActive?: boolean;  // Optional prop
}

const UserProfile: React.FC<UserProps> = ({ name, age, isActive = true }) => {
  // Komponen
};
```

### b. Pemahaman tentang TanStack

TanStack (sebelumnya dikenal sebagai React Query) adalah kumpulan library open-source untuk pengembangan web modern. Beberapa poin penting:

1. **React Query**: Untuk manajemen state server dan caching
   - Menangani data fetching, caching, dan state management
   - Mendukung infinite queries, pagination, dan optimistic updates
   - Memiliki devtools untuk debugging

2. **TanStack Table**: Library untuk membuat tabel yang powerful
   - Headless UI untuk kontrol penuh atas UI
   - Dukungan untuk sorting, filtering, dan pagination
   - Performa tinggi untuk dataset besar

3. **TanStack Router**: Solusi routing yang type-safe
   - Type-safe routing dengan dukungan TypeScript
   - Route-based code splitting
   - Nested layouts dan routes

4. **Keuntungan Utama**:
   - Developer experience yang lebih baik
   - Performa yang dioptimalkan
   - Komunitas yang aktif dan dokumentasi yang lengkap
   - Ringan dan modular

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
