import type { Metadata } from "next";
import Link from "next/link";

const description = "Keep five plates spinning, switch your rhythm for bowls and trays, and fend off a mischievous monkey. SpinGo is available on Google Play for Android.";
const playStoreUrl = "https://play.google.com/store/apps/details?id=com.bamnamulab.spingo";

export const metadata: Metadata = {
  title: "SpinGo | Circus Plate Spinning Game",
  description,
  alternates: { canonical: "/wiki/spingo" },
  openGraph: {
    title: "SpinGo | Circus Plate Spinning Game",
    description,
    url: "/wiki/spingo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpinGo | Circus Plate Spinning Game",
    description,
  },
};

export default function SpinGoWikiPage() {
  return (
    <main style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 20px" }}>
      <h1>SpinGo: Circus Plate Spinning Game</h1>
      <p>Five plates are already spinning when the curtain rises. Swipe each pole to keep its plate in motion. Too slow and the plate falls. Too fast and it flies off. How long can you keep all five spinning?</p>

      <h2>How to play</h2>
      <ul>
        <li>Adjust your rhythm as bowls and trays replace the plates. Swipe more slowly for bowls and faster for trays.</li>
        <li>When the monkey shakes a pole, press and hold it with one finger. Keep the other dishes spinning with another.</li>
        <li>Compare your best time with players around the world on the leaderboard.</li>
      </ul>

      <h2>About the project</h2>
      <p>I designed, developed, and published SpinGo as a solo developer at BamnamuLab. I used Flutter and Flame to give each type of dish its own rhythm and added multi-touch controls so players can defend one pole while spinning another.</p>
      <p>The circus edition launched on Google Play for Android on December 16, 2026.</p>
      <p>A Google Play promotional content event runs from December 24, 2026 to January 21, 2027.</p>

      <h2>Links</h2>
      <ul>
        <li><a href={playStoreUrl} target="_blank" rel="noreferrer">Get it on Google Play</a></li>
        <li><Link href="/">Visit BamnamuLab Portfolio</Link></li>
      </ul>

      <hr style={{ margin: "40px 0" }} />
      <h2>한국어 소개</h2>
      <p>밤나무랩이 기획부터 개발, 출시까지 1인으로 진행한 안드로이드 게임입니다. Flutter와 Flame으로 서커스 무대 위 다섯 개의 접시를 구현했습니다.</p>
      <p>손가락으로 막대를 쓸어 접시를 돌려 보세요. 접시가 사발이나 쟁반으로 바뀌면 손놀림도 달라집니다. 사발은 천천히, 쟁반은 빠르게 돌려야 합니다. 원숭이가 막대를 흔들 때는 그 막대를 꾹 누르고 다른 손가락으로 나머지 접시를 돌리세요. 공연이 끝나면 세계 순위표에서 내 기록을 확인할 수 있습니다.</p>
      <p>서커스 리뉴얼 버전은 2026년 12월 16일 Google Play에 정식 출시됐습니다. 2026년 12월 24일부터 2027년 1월 21일까지 Google Play 프로모션 콘텐츠 이벤트를 진행합니다.</p>
      <p><a href={playStoreUrl} target="_blank" rel="noreferrer">Google Play에서 다운로드</a></p>
    </main>
  );
}
