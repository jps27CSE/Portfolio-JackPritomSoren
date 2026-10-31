import { Inter, Bricolage_Grotesque, JetBrains_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import ClientLayout from './ClientLayout';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  // next/font has no metric overrides for these faces; without this it
  // logs a failure on every compile.
  adjustFontFallback: false,
  axes: ['opsz'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-mono',
});

const editorial = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  adjustFontFallback: false,
});

export const metadata = {
  metadataBase: new URL('https://jackpritomsoren.vercel.app'),
  title: {
    default: 'Jack Pritom Soren — Full-Stack Software Engineer',
    template: '%s — Jack Pritom Soren',
  },
  description:
    'Full-Stack Engineer specializing in React.js, Next.js, Angular, TypeScript, Node.js, NestJS, Spring Boot, and Docker. Building scalable, high-performance, and AI-powered web applications.',
  keywords: [
    'Jack Pritom Soren',
    'Full Stack Developer',
    'Software Engineer',
    'React Developer',
    'Next.js',
    'MERN Stack',
    'JavaScript',
    'Spring Boot',
    'Supabase',
    'Frontend Developer',
    'Backend Developer',
    'Portfolio',
  ],
  authors: [{ name: 'Jack Pritom Soren' }],
  creator: 'Jack Pritom Soren',
  publisher: 'Jack Pritom Soren',
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Jack Pritom Soren',
    title: 'Jack Pritom Soren — Full-Stack Software Engineer',
    description:
      'Full-Stack Engineer specializing in React.js, Next.js, Angular, TypeScript, Node.js, NestJS, Spring Boot, and Docker.',
    images: [{ url: '/images/pp.png', width: 400, height: 400, alt: 'Jack Pritom Soren' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jack Pritom Soren — Full-Stack Software Engineer',
    description:
      'Full-Stack Engineer specializing in React.js, Next.js, Angular, TypeScript, Node.js, NestJS, Spring Boot, and Docker.',
    images: ['/images/pp.png'],
    creator: '@jps27',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function RootLayout({ children }) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jack Pritom Soren',
    jobTitle: 'Full-Stack Software Engineer',
    description:
      'Full-Stack Engineer specializing in React.js, Next.js, Angular, TypeScript, Node.js, NestJS, Spring Boot, and Docker.',
    url: 'https://jackpritomsoren.vercel.app',
    image: 'https://jackpritomsoren.vercel.app/images/pp.png',
    sameAs: [
      'https://github.com/jps27cse',
      'https://www.linkedin.com/in/jps27cse/',
      'https://www.youtube.com/@jps27',
      'https://medium.com/@jackpritomsoren',
      'https://www.threads.net/@jps.27',
      'https://dev.to/jps27cse',
    ],
    knowsAbout: [
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Angular',
      'Node.js',
      'NestJS',
      'MongoDB',
      'Spring Boot',
      'Supabase',
      'Docker',
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} ${mono.variable} ${editorial.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
