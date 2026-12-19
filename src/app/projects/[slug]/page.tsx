import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "../../../data/portfolio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);
  if (!project) notFound();
  if (project.slug !== "spingo") return {};

  return {
    title: project.title,
    description: project.desc,
    alternates: { canonical: "/projects/spingo" },
    openGraph: {
      title: project.title,
      description: project.desc,
      url: "/projects/spingo",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.desc,
    },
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
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12 ${project.slug === "spingo" ? "flex-wrap gap-3" : ""}`}>
          <Link href="/" className="font-black">
            ← PARK SANGHYUG
          </Link>
          <div className={`flex gap-2 ${project.slug === "spingo" ? "flex-wrap" : ""}`}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#a6413a] px-5 py-2 text-sm font-bold text-white"
              >
                Live App
              </a>
            )}

            {project.youtubeId && project.slug !== "spingo" && (
              <a
                href={`https://youtu.be/${project.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1f2a37] px-5 py-2 text-sm font-bold text-white"
              >
                Demo Video
              </a>
            )}

            {project.youtubeShorts && (
              <a
                href={`https://youtube.com/shorts/${project.youtubeShorts}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#ff0033] px-5 py-2 text-sm font-bold text-white"
              >
                Shorts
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

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-5">
              <Image
                src={project.icon}
                alt={`${project.title} icon`}
                width={96}
                height={96}
                className={`rounded-3xl shadow-xl ${project.slug === "spingo" ? "shrink-0" : ""}`}
              />
              <div className={project.slug === "spingo" ? "min-w-0" : undefined}>
                <p className="text-sm font-bold text-[#a6413a]">
                  PROJECT {project.id}
                </p>
                <h1 className={`mt-2 font-black ${project.slug === "spingo" ? "break-words text-3xl sm:text-5xl" : "text-5xl"}`}>{project.title}</h1>
              </div>
            </div>

            <p className="mt-8 text-2xl font-bold leading-9">{project.type}</p>
            <p className="mt-6 text-lg leading-9 text-[#59616d]">
              {project.desc}
            </p>

            {project.availabilityNote && (
              <div className="mt-6 rounded-2xl border border-black/10 bg-white p-5 text-sm leading-7 text-[#59616d]">
                {project.availabilityNote}
              </div>
            )}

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
                <div className="aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${project.youtubeId}`}
                    title={project.slug === "spingo" ? "SpinGo 접시를 돌려라 게임 소개 영상" : `${project.title} Demo`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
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
