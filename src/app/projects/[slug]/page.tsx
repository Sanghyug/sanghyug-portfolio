import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "../../../data/portfolio";

type ProjectParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectParams): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) notFound();
  const title = `${project.title} — ${project.type}`;
  const url = `/projects/${project.slug}`;
  return {
    title,
    description: project.desc,
    alternates: { canonical: url },
    openGraph: { title, description: project.desc, url, type: "website", images: [{ url: project.icon, alt: `${project.title} 앱 아이콘` }] },
    twitter: { card: project.slug === "spingo" ? "summary_large_image" : "summary", title, description: project.desc, images: [project.icon] },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const foundProject = projectsData.find((item) => item.slug === slug);

  if (!foundProject) {
    notFound();
  }

  const project = foundProject;
  const isLandscape = project.screenType === "landscape";

  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#1f2a37]">
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-[#f5f2ec]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-12 md:py-4">
          <Link href="/" className="shrink-0 font-black">
            ← PARK SANGHYUG
          </Link>
          <div className="flex flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#a6413a] px-5 py-2 text-sm font-bold text-white"
              >
                공식 사이트 ↗
              </a>
            )}

            {project.youtubeId && (
              <a
                href={`https://youtu.be/${project.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1f2a37] px-5 py-2 text-sm font-bold text-white"
              >
                {project.videoLabel || "Demo Video"} ↗
              </a>
            )}

            {project.youtubeShorts && (
              <a
                href={`https://youtube.com/shorts/${project.youtubeShorts}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#ff0033] px-5 py-2 text-sm font-bold text-white"
              >
                {project.shortsLabel ? "홍보 Shorts ↗" : "Shorts"}
              </a>
            )}

            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#2563eb] px-5 py-2 text-sm font-bold text-white"
              >
                Google Play
              </a>
            )}
            {project.wikiUrl && (
              <a
                href={project.wikiUrl}
                target={project.wikiUrl.startsWith("/") ? undefined : "_blank"}
                rel="noreferrer"
                className="rounded-full bg-[#6b5b95] px-5 py-2 text-sm font-bold text-white"
              >
                Wiki
              </a>
            )}
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-44 md:px-12 md:pt-32">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-5">
              <Image
                src={project.icon}
                alt={`${project.title} icon`}
                width={96}
                height={96}
                className="shrink-0 rounded-3xl shadow-xl"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#a6413a]">
                  PROJECT {project.id}
                </p>
                <h1 className="mt-2 break-words text-3xl font-black sm:text-5xl">{project.title}</h1>
              </div>
            </div>

            <p className="mt-8 text-2xl font-bold leading-9">{project.type}</p>
            <p className="mt-6 text-lg leading-9 text-[#59616d]">
              {project.desc}
            </p>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#a6413a]/25 bg-white px-5 py-4 font-bold text-[#a6413a]">
                <span>{project.slug === "bogople" ? "공식 사이트 ↗" : "직접 체험하기 ↗"}</span>
                <span className="break-all text-sm text-[#59616d]">{new URL(project.liveUrl).hostname}</span>
              </a>
            )}
            {project.availabilityNote && <p className="mt-5 rounded-2xl border border-[#e2d4de] bg-white p-4 text-sm leading-7 text-[#665263]">{project.availabilityNote}</p>}
            {project.slug === "naezzal4zzal" && <Link href="/wiki/naezzal4zzal" className="mt-5 inline-block font-bold text-[#a6413a] underline underline-offset-4">사용 방법과 기능 자세히 보기</Link>}

            <div className="mt-8 grid grid-cols-2 gap-3">
              <Info label="Stage" value={project.stage} />
              <Info label="Role" value={project.role} />
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#59616d]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            {project.features && (
              <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-black">주요 기능</h2>
                <ul className="mt-6 space-y-4">
                  {project.features.map((feature) => (
                    <li key={feature} className="rounded-2xl bg-[#f5f2ec] px-5 py-4 text-base leading-7 text-[#59616d]">{feature}</li>
                  ))}
                </ul>
              </section>
            )}
            {isLandscape ? (
              <div className="space-y-6">
                {project.screens.map((screen, index) => (
                  <Image
                    key={screen}
                    src={screen}
                    alt={`${project.title} screen ${index + 1}`}
                    width={1200}
                    height={675}
                    className="h-auto w-full rounded-[2rem] object-contain shadow-xl"
                  />
                ))}
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {project.screens.map((screen, index) => (
                  <Image
                    key={screen}
                    src={screen}
                    alt={`${project.title} screen ${index + 1}`}
                    width={430}
                    height={860}
                    className={`w-full rounded-[2rem] object-cover shadow-xl ${
                      index === 1 ? "md:mt-14" : ""
                    }`}
                  />
                ))}
              </div>
            )}

            {project.youtubeId && (
              <div className="mt-10 overflow-hidden rounded-[2rem] bg-black shadow-2xl">
                {project.videoLabel && <h2 className="bg-white px-5 py-4 text-base font-bold">{project.videoLabel}</h2>}
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${project.youtubeId}`}
                    title={project.slug === "spingo" ? "SpinGo 접시를 돌려라 게임 소개 영상" : `${project.title} ${project.videoLabel || "Demo"}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
            {project.youtubeShorts && project.shortsLabel && (
              <section className="mt-10 rounded-[2rem] border border-black/10 bg-white p-5 shadow-sm sm:p-7" aria-label={project.shortsLabel}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-black">{project.shortsLabel}</h2>
                  <a href={`https://youtube.com/shorts/${project.youtubeShorts}`} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#a6413a] underline underline-offset-4">YouTube에서 보기 ↗</a>
                </div>
                <div className="mx-auto aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-2xl bg-black">
                  <iframe src={`https://www.youtube.com/embed/${project.youtubeShorts}`} title={project.shortsLabel} className="h-full w-full" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
              </section>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5">
      <p className="text-xs font-bold text-[#a6413a]">{label}</p>
      <p className="mt-2 text-sm font-bold leading-6">{value}</p>
    </div>
  );
}
