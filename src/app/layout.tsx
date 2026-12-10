import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://sanghyug-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Park Sanghyug | AI-Native Builder Portfolio",
    template: "%s | Park Sanghyug",
  },
  description:
    "밤나무랩 박상혁의 앱·게임·웹 포트폴리오입니다. ChantKPop, 내짤4짤, 엄마는꽃, 나의 달과 SpinGo를 소개하고 공식 서비스로 연결합니다.",
  keywords: [
    "Park Sanghyug",
    "박상혁",
    "밤나무랩",
    "AI Developer",
    "AI Native Builder",
    "Flutter Developer",
    "React Developer",
    "SpinGo",
    "비빔팡",
    "엄마는꽃",
    "내짤4짤",
    "ChantKPop",
    "Mea Luna",
    "나의 달",
  ],
  openGraph: {
    title: "Park Sanghyug | AI-Native Builder Portfolio",
    description:
      "AI 기반 앱·게임·웹 프로젝트를 직접 기획하고 개발하는 Park Sanghyug의 포트폴리오입니다.",
    url: siteUrl,
    siteName: "Park Sanghyug Portfolio",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Park Sanghyug | AI-Native Builder Portfolio",
    description:
      "AI 기반 앱·게임·웹 프로젝트를 직접 기획하고 개발하는 포트폴리오입니다.",
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "cfzsa5X25-2hjNqZflmwPfhyK8XtR9awH-51neDBqSw",
    other: {
      "naver-site-verification":
        "64a42c97b386cd358427cdb4ea2137e15d4e1fd1",
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2FZ11Y0KHR"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2FZ11Y0KHR');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
