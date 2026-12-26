import Image from "next/image";
import Link from "next/link";
import { profileData, projectsData } from "../data/portfolio";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#1f2a37]">
      <Nav />

      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-12 pt-24 md:grid-cols-[1.2fr_0.8fr] md:px-12 md:pt-28"
      >
        <div>
          <p className="mb-5 text-sm font-bold tracking-[0.28em] text-[#a6413a]">
            BAMNAMU LAB / AI-NATIVE BUILDER
          </p>

          <h1 className="text-6xl font-black leading-[0.95] tracking-tight md:text-8xl">
            PARK
            <br />
            SANGHYUG
          </h1>

          <p className="mt-8 text-2xl font-medium md:text-3xl">
            밤나무랩 · AI와 함께 만드는 제품
          </p>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#59616d]">
            {profileData.mainHook}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-[#1f2a37] px-6 py-3 text-sm font-bold text-white"
            >
              제품 살펴보기
            </a>
            <a
              href="#contact"
              className="rounded-full border border-black/15 px-6 py-3 text-sm font-bold"
            >
              협업 문의
            </a>
          </div>
        </div>

        <Image
          src="/profile.png"
          alt="Park Sanghyug profile"
          width={720}
          height={720}
          priority
          className="aspect-[4/5] w-full max-w-md justify-self-center rounded-[2.5rem] object-cover shadow-xl"
        />
        <p className="text-sm font-semibold text-[#66707c] md:col-span-2">2026년 10월 창업 · AI 협업으로 기획부터 출시·운영까지 · 2026.12.26 업데이트</p>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <SectionTitle
          eyebrow="PRODUCTS"
          title="제품과 서비스"
          desc="내짤4짤·보고플의 사업화와 SpinGo의 글로벌 출시를 중심으로, 밤나무랩이 AI와 함께 만든 8개 제품을 소개합니다."
        />

        <div className="mt-8 grid gap-3 rounded-[2rem] border border-black/10 bg-white/70 p-5 sm:grid-cols-3 sm:p-7" aria-label="주요 사업 진행 상황">
          <div><p className="text-xs font-bold tracking-widest text-[#a6413a]">01 · PHOTO &amp; AI VIDEO</p><p className="mt-2 text-lg font-black">내짤4짤</p><p className="mt-1 text-sm leading-6 text-[#59616d]">카카오페이 가맹점 심사 통과, 운영 전 결제 검증 중</p></div>
          <div><p className="text-xs font-bold tracking-widest text-[#a6413a]">02 · MEMORIES</p><p className="mt-2 text-lg font-black">보고플</p><p className="mt-1 text-sm leading-6 text-[#59616d]">카카오 로그인 및 AI 영상 구현, 서비스 오픈 준비</p></div>
          <div><p className="text-xs font-bold tracking-widest text-[#a6413a]">03 · GAME</p><p className="mt-2 text-lg font-black">SpinGo</p><p className="mt-1 text-sm leading-6 text-[#59616d]">Google Play 출시, 177개 국가·지역 대상 이벤트 진행</p></div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, index) => (
            <article
              key={project.slug}
              className={`group flex flex-col rounded-[2rem] border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${index < 3 ? "border-[#a6413a]/25" : "border-black/10"}`}
            >
              <div className="flex items-center gap-4">
                <Image
                  src={project.icon}
                  alt={`${project.title} icon`}
                  width={72}
                  height={72}
                  className="rounded-2xl shadow-md"
                />
                <div>
                  <p className="text-xs font-bold text-[#a6413a]">
                    {index < 3 ? "FEATURED PROJECT" : `PROJECT ${project.id}`}
                  </p>
                  <h3 className="mt-1 text-2xl font-black">
                    <Link href={`/projects/${project.slug}`} className="hover:underline">{project.title}</Link>
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm font-bold text-[#59616d]">
                {project.type}
              </p>
              <p className="mt-3 text-sm leading-7 text-[#66707c]">
                {project.desc}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#f5f2ec] px-3 py-1 text-xs font-bold text-[#59616d]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-7">
                <p className="mb-4 text-xs font-semibold leading-5 text-[#66707c]">{project.stage}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href={`/projects/${project.slug}`} className="text-sm font-black text-[#a6413a] hover:underline">
                    자세히 보기 →
                  </Link>
                  {project.playStoreUrl && (
                    <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#1f2a37] px-4 py-2 text-sm font-bold text-white">Google Play ↗</a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#1f2a37] px-4 py-2 text-sm font-bold text-white" aria-label={`${project.title} 공식 사이트 열기 (새 창)`}>
                      {project.slug === "bogople" ? "공식 사이트 ↗" : "사이트 열기 ↗"}
                    </a>
                  )}
                </div>
                {project.shortsLabel && project.youtubeShorts && (
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-black/10 pt-4 text-sm font-bold text-[#a6413a]">
                    <a href={`https://youtube.com/shorts/${project.youtubeShorts}`} target="_blank" rel="noopener noreferrer" className="hover:underline">홍보 Shorts ↗</a>
                    {project.youtubeId && <a href={`https://youtu.be/${project.youtubeId}`} target="_blank" rel="noopener noreferrer" className="hover:underline">홍보 영상 ↗</a>}
                  </div>
                )}
                {project.liveUrl && <p className="mt-3 break-all text-xs text-[#66707c]">{new URL(project.liveUrl).hostname}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <SectionTitle eyebrow="ABOUT ME" title="박상혁 · Founder" />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {profileData.aboutMe.map((item) => (
            <div
              key={item.step}
              className="rounded-[2rem] border border-black/10 bg-white/75 p-8 shadow-sm"
            >
              <p className="text-sm font-bold text-[#a6413a]">{item.step}</p>
              <h3 className="mt-4 text-2xl font-black">{item.role}</h3>
              <p className="mt-4 text-lg font-bold leading-7">{item.title}</p>
              <p className="mt-4 text-sm leading-7 text-[#66707c]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="workflow" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <SectionTitle
          eyebrow="AI WORKFLOW"
          title="AI와 협업한 방식"
          desc="아이디어와 요구사항은 제가 결정하고 AI와 함께 기획·개발·디자인·검증·배포·사업화를 진행합니다."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {profileData.aiWorkflow.map((agent) => (
            <div
              key={agent.num}
              className="rounded-[2rem] border border-black/10 bg-white/75 p-7 shadow-sm"
            >
              <p className="text-sm font-bold text-[#a6413a]">{agent.num}</p>
              <h3 className="mt-4 text-xl font-black">{agent.role}</h3>
              <p className="mt-4 text-sm leading-7 text-[#66707c]">
                {agent.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-4 pt-12 md:px-12">
        {" "}
        <div className="grid gap-8 rounded-[2.5rem] border border-black/10 bg-white/70 p-8 shadow-sm md:grid-cols-[0.35fr_0.65fr] md:p-10">
          {" "}
          <div className="flex items-center gap-5 border-black/10 md:border-r md:pr-8">
            {" "}
            <Image
              src="/bamnamulab-logo.png"
              width={96}
              height={96}
              alt="BamnamuLab Logo"
              className="h-24 w-24 rounded-full object-contain"
            />{" "}
            <div>
              {" "}
              <p className="text-sm font-bold tracking-[0.25em] text-[#a6413a]">
                {" "}
                BAMNAMU LAB{" "}
              </p>{" "}
              <h3 className="mt-2 text-3xl font-black text-[#1f2a37]">
                {" "}
                밤나무랩{" "}
              </h3>{" "}
              <p className="mt-2 text-sm text-[#66707c]">
                {" "}
                AI 기반 1인 제품 개발 스튜디오{" "}
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="text-base leading-8 text-[#59616d]">
            {" "}
            <p>
              {" "}
              어릴 때 가난한 어머니와 밤을 주웠던 적이 있었습니다. 검은
              비닐봉투를 들고 밤나무 밑을 꼼꼼히 뒤졌지만, 다시 그 자리로
              돌아가니 또 밤이 떨어져 있었습니다.{" "}
            </p>{" "}
            <p className="mt-4">
              {" "}
              “방금 주웠는데 또 있어.”라고 말하니 어머니가 “밤나무는 원래
              그래야.”라고 하셨습니다. 그 말이 너무 듣기 좋아서 내내 마음에 품고
              있다가 딸아이 이름을 ‘세상의 밤나무’로 지었습니다.{" "}
            </p>{" "}
            <p className="mt-4 font-bold text-[#1f2a37]">
              {" "}
              세상을 풍요롭게 하는 지혜와 품성을 가지길 바랐기 때문입니다. 1인
              크리에이티브 작업실 이름이 밤나무랩인 이유입니다.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </section>

      <footer id="contact" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="rounded-[2.5rem] bg-[#1f2a37] p-10 text-white md:p-14">
          <p className="text-sm font-bold tracking-[0.28em] text-[#d6a19b]">
            CONTACT
          </p>
          <h2 className="mt-6 text-4xl font-black md:text-6xl">
            좋은 아이디어를
            <br />
            <span className="text-[#d6a19b]">함께 서비스로 만듭니다.</span>
          </h2>

          <div className="mt-10 grid gap-4 text-lg md:grid-cols-3">
            <p>
              {profileData.name} / {profileData.englishName}
            </p>
            <p className="break-all"><a href={`mailto:${profileData.email}`} className="underline underline-offset-4">{profileData.email}</a></p>
            <p><a href={`tel:${profileData.phone}`} className="underline underline-offset-4">{profileData.phone}</a></p>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-black/10 bg-white p-6">
            <h3 className="text-2xl font-black">협업·파트너십 문의</h3>
            <p className="mt-3 text-sm leading-7 text-[#59616d]">
              콘텐츠 제휴, 서비스 연동, 공동 마케팅, 사업 협력 및 투자 관련 문의를 환영합니다. 이메일 또는 아래 문의 양식으로 연락해 주세요.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="rounded-2xl bg-[#f5f2ec] p-4">
                <p className="font-bold">협업 문의</p>
                <p className="mt-1 text-[#59616d]">
                  AI 영상·게임 콘텐츠와 플랫폼 협업을 제안합니다.
                </p>
              </div>
              <div className="rounded-2xl bg-[#f5f2ec] p-4">
                <p className="font-bold">Contact</p>
                <p className="mt-1 text-[#59616d]">{profileData.email}</p>
              </div>
            </div>
          </div>

          <form
            action="https://formspree.io/f/xlgvqlly"
            method="POST"
            className="rounded-[2rem] bg-white p-6 text-[#1f2a37]"
          >
            <div className="grid gap-4">
              <input
                name="name"
                aria-label="이름"
                className="rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none"
                placeholder="이름"
                required
              />

              <input
                name="email"
                aria-label="이메일"
                type="email"
                className="rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none"
                placeholder="이메일"
                required
              />

              <textarea
                name="message"
                aria-label="메시지"
                className="min-h-36 rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none"
                placeholder="메시지를 남겨주세요."
                required
              />

              <button
                type="submit"
                className="rounded-full bg-[#a6413a] px-6 py-3 text-sm font-black text-white"
              >
                메시지 보내기
              </button>
            </div>
          </form>
        </div>
      </footer>
    </main>
  );
}

function Nav() {
  const items = [
    { href: "#home", label: "홈" },
    { href: "#about", label: "소개" },
    { href: "#projects", label: "제품" },
    { href: "#workflow", label: "AI" },
    { href: "#contact", label: "문의" },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f5f2ec]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:justify-end sm:gap-4 md:px-12">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex min-h-9 items-center justify-center rounded-full px-2 text-xs font-bold sm:px-4 sm:text-sm text-[#59616d] transition hover:bg-[#1f2a37] hover:text-white"
            title={item.label}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div>
      <p className="text-sm font-bold tracking-[0.28em] text-[#a6413a]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
        {title}
      </h2>
      {desc && <p className="mt-5 max-w-3xl text-lg text-[#66707c]">{desc}</p>}
    </div>
  );
}
