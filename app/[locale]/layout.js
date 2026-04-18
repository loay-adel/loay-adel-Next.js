import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const metadata = {
    en: {
      title: "Loay Adel - MERN Stack Developer | React & Next.js Specialist",
      description:
        "Professional MERN Stack developer specializing in React, Next.js, and full-stack JavaScript. Building fast, scalable web applications with exceptional user experiences.",
      keywords:
        "MERN Stack, React Developer, Next.js Specialist, Full Stack JavaScript, Web Developer, Portfolio",
      openGraph: {
        title: "Loay Adel - MERN Stack Developer",
        description:
          "Building fast, scalable web applications with modern technologies",
        siteName: "Loay Adel Portfolio",
        locale: "en_US",
        type: "website",
      },
    },
    ar: {
      title: "لؤي عادل - مطور MERN Stack | متخصص في React و Next.js",
      description:
        "مطور محترف في MERN Stack متخصص في React و Next.js وتطبيقات JavaScript الكاملة. بناء تطبيقات ويب سريعة وقابلة للتطوير مع تجارب مستخدم استثنائية.",
      keywords:
        "MERN Stack, مطور React, متخصص Next.js, JavaScript كامل المكدس, مطور ويب, محفظة أعمال",
      openGraph: {
        title: "لؤي عادل - مطور MERN Stack",
        description: "بناء تطبيقات ويب سريعة وقابلة للتطوير بأحدث التقنيات",
        siteName: "لؤي عادل | محفظة أعمال",
        locale: "ar_AR",
        type: "website",
      },
    },
  };

  const currentMetadata = metadata[locale] || metadata.en;

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://loayadel.com",
    ),
    title: {
      template: `%s | ${currentMetadata.title.split(" - ")[0]}`,
      default: currentMetadata.title,
    },
    description: currentMetadata.description,
    keywords: currentMetadata.keywords,
    authors: [{ name: "Loay Adel", url: "https://github.com/loay-adel" }],
    creator: "Loay Adel",
    publisher: "Loay Adel",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      ...currentMetadata.openGraph,
      url: process.env.NEXT_PUBLIC_SITE_URL || "https://loayadel.com",
      images: [
        {
          url: "/web-app-manifest-512x512.png",
          width: 1200,
          height: 630,
          alt: "Loay Adel - MERN Stack Developer Portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: currentMetadata.openGraph.title,
      description: currentMetadata.openGraph.description,
      images: ["/web-app-manifest-512x512.png"],
      creator: "@loayadel",
      site: "@loayadel",
    },
    icons: {
      icon: [
        { url: "/web-app-manifest-192x192.png", sizes: "any" },
        { url: "/web-app-manifest-192x192.png", type: "image/svg+xml" },
      ],
      apple: [{ url: "/apple-icon.webp", sizes: "180x180", type: "image/png" }],
      other: [
        {
          rel: "mask-icon",
          url: "/web-app-manifest-192x192.png",
          color: "#6366f1",
        },
      ],
    },
    manifest: "/site.webmanifest",
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      // Add other verification codes as needed
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}`,
      languages: {
        en: `${process.env.NEXT_PUBLIC_SITE_URL}/en`,
        ar: `${process.env.NEXT_PUBLIC_SITE_URL}/ar`,
        "x-default": `${process.env.NEXT_PUBLIC_SITE_URL}/en`,
      },
    },
    category: "technology",
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }
  const messages = await getMessages();

  const isRTL = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRTL ? "rtl" : "ltr"}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link rel="dns-prefetch" href="https://vercel.live" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
        <meta
          name="theme-color"
          content="#0b0f19"
          media="(prefers-color-scheme: dark)"
        />
        <meta
          name="theme-color"
          content="#ffffff"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Loay Adel Portfolio" />

        <meta name="msapplication-TileColor" content="#0b0f19" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* General SEO */}
        <meta name="author" content="Loay Adel" />
        <meta
          name="copyright"
          content={`© ${new Date().getFullYear()} Loay Adel`}
        />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="7 days" />

        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Loay Adel - MERN Stack Developer Portfolio"
        />
        <meta
          property="og:locale:alternate"
          content={locale === "en" ? "ar_AR" : "en_US"}
        />

        <meta
          name="twitter:image:alt"
          content="Loay Adel - MERN Stack Developer Portfolio"
        />

        <meta name="geo.region" content="EG" />
        <meta name="geo.placename" content="Egypt" />
        <meta name="geo.position" content="26.820553;30.802498" />
        <meta name="ICBM" content="26.820553, 30.802498" />

        <Script
          id="person-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Loay Adel",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://loayadel.com",
              sameAs: [
                "https://github.com/loay-adel",
                "https://linkedin.com/in/loay-adel",
                "https://twitter.com/loayadel",
              ],
              jobTitle: "MERN Stack Developer",
              worksFor: {
                "@type": "Organization",
                name: "Freelance",
              },
              alumniOf: {
                "@type": "EducationalOrganization",
                name: "Your University Name",
              },
              knowsAbout: [
                "React",
                "Next.js",
                "Node.js",
                "MongoDB",
                "Express",
                "TypeScript",
              ],
              image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://loayadel.com"}/profile.jpg`,
            }),
          }}
        />

        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Loay Adel Portfolio",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://loayadel.com",
              description:
                "Professional portfolio of Loay Adel, MERN Stack Developer",
              inLanguage: locale === "en" ? "English" : "Arabic",
              author: {
                "@type": "Person",
                name: "Loay Adel",
              },
            }),
          }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col antialiased bg-background text-foreground"
        suppressHydrationWarning
      >
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone="Africa/Cairo"
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
            suppressHydrationWarning
          >
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
