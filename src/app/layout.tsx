import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://sanghyug-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "밤나무랩 | Park Sanghyug",
    template: "%s | Park Sanghyug",
  },
  description:
    "밤나무랩 박상혁의 앱·게임·웹 포트폴리오입니다. 내짤4짤, 보고플, SpinGo, ChantKPop, 엄마는꽃, 나의 달, 비빔팡과 비트윈를 소개하고 공식 서비스로 연결합니다.",
  keywords: [
    "Park Sanghyug",
    "박상혁",
    "밤나무랩",
    "AI Developer",
    "AI Native Builder",
    "Flutter Developer",
    "React Developer",
    "SpinGo",
    "보고플",
    "Bogople",
    "Kakao Login",
    "비빔팡",
    "엄마는꽃",
    "내짤4짤",
    "ChantKPop",
    "Mea Luna",
    "나의 달",
  ],
  openGraph: {
    title: "밤나무랩 | Park Sanghyug",
    description:
      "AI와 함께 실제 앱·게임을 만들고 사업화하는 밤나무랩 박상혁의 포트폴리오. 내짤4짤, 보고플, SpinGo 등 8개 프로젝트.",
    url: siteUrl,
    siteName: "Park Sanghyug Portfolio",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "밤나무랩 | Park Sanghyug",
    description:
      "내짤4짤, 보고플, SpinGo 등 밤나무랩의 AI 앱·게임 프로젝트.",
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
