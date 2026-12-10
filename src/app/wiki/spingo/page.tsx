export const metadata = {
  alternates: { canonical: "/wiki/spingo" },
  title: "SpinGo | Circus Plate Spinning Game",
  description:
    "SpinGo is a circus plate-spinning game. Its renewal starts with five plates, changing dishes, and a mischievous monkey. The renewed version is in mobile testing.",
};

export default function SpinGoWikiPage() {
  return (
    <main style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 20px" }}>
      <h1>SpinGo: Circus Plate Spinning Game</h1>

      <p>
        <strong>SpinGo</strong> is a casual mobile game inspired by circus plate
        spinning. The player moves the poles to spin plates and must keep them balanced.
        A renewed cartoon-style circus version is currently in mobile testing.
      </p>

      <p>
        If the plate spins too slowly, it falls. If it spins too fast, it flies
        away. The core gameplay is about maintaining tension between these two
        failure states.
      </p>

      <h2>What kind of game is SpinGo?</h2>

      <ul>
        <li>Casual arcade game</li>
        <li>Plate spinning game</li>
        <li>Swipe-based balancing game</li>
        <li>Circus-inspired mobile game</li>
        <li>Reaction and concentration game</li>
      </ul>

      <h2>Gameplay concept</h2>

      <p>
        SpinGo is built around a simple physical idea: a spinning plate needs
        enough speed to stay balanced, but too much speed becomes dangerous.
      </p>

      <p>
        The player must repeatedly swipe to maintain the correct rotation speed
        while managing five plates from the start. Over time, plates change into
        bowls and rectangular trays. Holding a pole for 0.7 seconds defends it
        from the monkey while another finger can keep other dishes spinning.
      </p>

      <h2>Key mechanics</h2>

      <ul>
        <li>Swipe to spin plates</li>
        <li>Too slow: the plate falls</li>
        <li>Too fast: the plate flies away</li>
        <li>Five plates from the start</li>
        <li>Plates change into bowls and rectangular trays</li>
        <li>A monkey can interfere with the spinning pole</li>
        <li>Hold a pole to defend it while spinning others with another finger</li>
      </ul>

      <h2>Who is it for?</h2>

      <ul>
        <li>Players who enjoy simple arcade games</li>
        <li>Players looking for short mobile game sessions</li>
        <li>Fans of skill-based casual games</li>
        <li>People who like unusual circus-themed game concepts</li>
        <li>Players who enjoy balancing mechanics and reaction challenges</li>
      </ul>

      <h2>Project information</h2>

      <ul>
        <li>Project name: SpinGo</li>
        <li>Developer: BamnamuLab</li>
        <li>Type: Casual mobile game</li>
        <li>Main topic: Circus plate spinning and arcade balance</li>
        <li>Platform: Android; renewed circus version in mobile testing</li>
        <li>The Google Play link and existing videos refer to the earlier release</li>
        <li>Engine: Flutter / Flame</li>
      </ul>

      <h2>Links</h2>

      <ul>
        <li>
          <a
            href="https://play.google.com/store/apps/details?id=com.bamnamulab.spingo"
            target="_blank"
          >
            Open the existing SpinGo release on Google Play
          </a>
        </li>
        <li>
          <a href="https://sanghyug-portfolio.vercel.app/" target="_blank">
            Visit BamnamuLab Portfolio
          </a>
        </li>
      </ul>

      <hr style={{ margin: "40px 0" }} />

      <h2>한국어 소개</h2>

      <p>
        <strong>SpinGo</strong>는 서커스 접시돌리기에서 영감을 받은 캐주얼
        아케이드 게임입니다.
      </p>

      <p>
        손가락으로 막대를 스와이프해 접시를 돌리고, 너무 느리면 떨어지고 너무
        빠르면 날아가는 긴장감 사이에서 균형을 유지해야 합니다.
      </p>
    </main>
  );
}
