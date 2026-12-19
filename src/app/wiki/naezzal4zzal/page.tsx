import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { naezzal4zzal as app } from "../../../data/naezzal4zzal";

const siteUrl = "https://sanghyug-portfolio.vercel.app";
const title = "내짤4짤 — 네컷사진 GIF·AI 영상 만들기 | 밤나무랩 위키";
const image = "/projects/naezzal4zzal/app-icon.webp";

export const metadata: Metadata = {
  title,
  description: app.description,
  alternates: { canonical: app.wikiPath },
  openGraph: {
    title,
    description: app.description,
    url: app.wikiPath,
    type: "article",
    locale: "ko_KR",
    modifiedTime: app.updated,
    images: [{ url: image, width: 512, height: 512, alt: "내짤4짤 앱 아이콘" }],
  },
  twitter: { card: "summary", title, description: app.description, images: [image] },
};

export default function Naezzal4zzalWikiPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}${app.wikiPath}#page`,
        url: `${siteUrl}${app.wikiPath}`,
        name: title,
        description: app.description,
        inLanguage: "ko",
        dateModified: app.updated,
        mainEntity: { "@id": `${app.url}#app` },
      },
      {
        "@type": "WebApplication",
        "@id": `${app.url}#app`,
        name: app.name,
        alternateName: [app.englishName, "4zzal", "내짤넷짤"],
        url: app.url,
        description: `${app.description} ${app.availability}`,
        image: `${siteUrl}${image}`,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        inLanguage: "ko",
        featureList: app.features,
        creator: { "@type": "Organization", name: "밤나무랩", alternateName: "BamnamuLab", url: siteUrl },
        subjectOf: { "@id": `${siteUrl}${app.wikiPath}#page` },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#fff8fb] px-5 py-10 text-[#382a38] sm:px-8 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-3xl">
        <nav aria-label="페이지 경로" className="mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#73527c]">
          <Link href="/" className="underline underline-offset-4">포트폴리오</Link>
          <Link href="/wiki" className="underline underline-offset-4">밤나무랩 위키</Link>
          <Link href="/projects/naezzal4zzal" className="underline underline-offset-4">프로젝트 소개</Link>
        </nav>
        <header>
          <div className="flex items-center gap-4">
            <Image src={image} alt="내짤4짤 앱 아이콘" width={72} height={72} className="rounded-2xl" />
            <div><p className="text-sm font-semibold text-[#9d3568]">밤나무랩 · BamnamuLab</p><h1 className="mt-1 text-4xl font-black sm:text-5xl">내짤4짤</h1></div>
          </div>
          <p className="mt-7 text-2xl font-bold leading-snug">네컷사진을 움짤과 AI 영상으로</p>
          <p className="mt-4 text-lg leading-8">{app.description}</p>
          <p className="mt-3 text-sm text-[#746674]">Naezzal4zzal · 4zzal · 읽는 이름: 내짤넷짤</p>
          <a href={app.url} className="mt-6 inline-flex rounded-full bg-[#d82d76] px-6 py-3 font-bold text-white">4zzal.com에서 시작하기 →</a>
          <p className="mt-5 text-sm text-[#746674]">소개 업데이트: <time dateTime={app.updated}>2026년 11월 28일</time></p>
        </header>
        <aside className="mt-8 rounded-2xl border border-[#ead8e6] bg-white p-5 text-sm leading-7" aria-label="현재 이용 안내">
          <strong className="block text-[#73527c]">현재 이용 안내</strong>{app.availability}
        </aside>
        <section className="mt-12" aria-labelledby="outputs">
          <h2 id="outputs" className="text-2xl font-bold">같은 사진으로 만드는 두 가지 결과</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#eedce7] bg-white p-6"><h3 className="text-xl font-bold">무료 GIF · 움직이는 짤</h3><p className="mt-3 leading-7">네 컷을 순서대로 재생해 사진마다 다른 표정과 포즈를 하나의 움짤로 모읍니다.</p></div>
            <div className="rounded-2xl border border-[#e0d5ef] bg-[#f6f1fb] p-6"><h3 className="text-xl font-bold">AI 영상 · 실사와 애니메이션</h3><p className="mt-3 leading-7">사진 속 인물의 움직임을 AI로 생성합니다. 자연스러운 실사 스타일과 펜화 느낌의 애니메이션 스타일을 선택할 수 있습니다.</p></div>
          </div>
        </section>
        <section className="mt-12" aria-labelledby="how-to">
          <h2 id="how-to" className="text-2xl font-bold">사용 방법</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 leading-8">
            <li>서랍이나 앨범 속 네컷사진을 촬영하거나 저장된 이미지를 불러옵니다.</li>
            <li>자동으로 나눈 네 장을 확인하고, 필요하면 자르기 영역을 조정합니다.</li>
            <li>무료 GIF를 만들거나, AI 영상 이용이 가능한 계정에서 로그인 후 실사·애니메이션 스타일을 선택합니다.</li>
            <li>완성된 결과를 저장하고 친구들과 공유하거나 내 보관함에 보관합니다.</li>
          </ol>
        </section>
        <section className="mt-12" aria-labelledby="faq">
          <h2 id="faq" className="text-2xl font-bold">자주 묻는 질문</h2>
          <dl className="mt-5 divide-y divide-[#eadce5]">{app.faqs.map(({question,answer})=><div key={question} className="py-5"><dt className="text-lg font-bold">{question}</dt><dd className="mt-2 leading-8 text-[#635463]">{answer}</dd></div>)}</dl>
        </section>
        <section lang="en" className="mt-10 rounded-2xl bg-white p-6 leading-8" aria-labelledby="english-summary">
          <h2 id="english-summary" className="text-2xl font-bold">Naezzal4zzal: Photo Booth GIF &amp; AI Video Maker</h2>
          <p className="mt-4">Naezzal4zzal (내짤4짤, also called 4zzal) is a mobile-friendly web app by BamnamuLab, created by Sanghyug Park. Its official website is <a className="font-bold underline" href={app.url}>4zzal.com</a>.</p>
          <p className="mt-3">Capture or upload a 1×4 photo booth strip or a 2×2 four-cut photo, review the extracted frames, and create a GIF that cycles through them. The separate AI video feature generates movement in photorealistic or illustrated animation styles.</p>
          <p className="mt-3">As of November 28, 2026, basic editing and GIF creation are free without sign-in. AI video creation is in a limited pilot using sign-in and credits; paid credit purchases are not yet available. Results can be saved and shared.</p>
        </section>
        <footer className="mt-12 border-t border-[#eadce5] pt-8">
          <p className="text-xl font-bold text-[#9d3568]">{app.tagline}</p>
          <p className="mt-3 leading-7">친구들과 찍은 사진에 새로운 움직임을 더하고, 추억을 함께 나누는 경험을 만듭니다.</p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold"><a href={app.url} className="underline underline-offset-4">공식 앱 · 4zzal.com</a><Link href="/projects/naezzal4zzal" className="underline underline-offset-4">프로젝트와 GIF 소개 영상</Link><a href="https://github.com/Sanghyug/naezzal4zzal-web" className="underline underline-offset-4">GitHub</a></div>
        </footer>
      </article>
    </main>
  );
}
