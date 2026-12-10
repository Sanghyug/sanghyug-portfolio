import { serviceUrls } from "../../../data/live-services";

export const metadata = {
  alternates: { canonical: "/wiki/mom-is-flower" },
  title: "Mom Is Flower | AI Flower Identification App",
  description:
    "Mom Is Flower is a Korean AI web app that identifies flowers from photos, explains flower meanings, and creates shareable flower cards.",
};

export default function MomIsFlowerWikiPage() {
  return (
    <main style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 20px" }}>
      <h1>Mom Is Flower: AI Flower Identification and Flower Card App</h1>

      <p>
        <strong>Mom Is Flower</strong> is a Korean AI web app that identifies
        flowers from photos, explains their meanings, and creates shareable
        flower cards.
      </p>

      <p>
        The app is designed for people who find flowers on the street, in a
        park, on a walk, or during travel and want to know what the flower is
        called.
      </p>

      <h2>What does Mom Is Flower do?</h2>

      <ul>
        <li>Identifies flowers from a photo</li>
        <li>Provides the flower name and flower language</li>
        <li>Explains flowering season and related stories</li>
        <li>Creates a simple flower card from the result</li>
        <li>Allows users to save or share their flower memory</li>
      </ul>

      <h2>Who is it for?</h2>

      <p>Mom Is Flower is useful for:</p>

      <ul>
        <li>People who want to identify wildflowers</li>
        <li>Gardeners and plant lovers</li>
        <li>Parents and children learning about flowers</li>
        <li>People who want to keep flower memories as cards</li>
        <li>Korean users looking for a simple flower identification app</li>
      </ul>

      <h2>How it works</h2>

      <p>
        A user takes or uploads a flower photo. The app analyzes the image with
        AI, estimates the flower name, and generates a short explanation
        including flower meaning and additional information.
      </p>

      <p>
        The result can be turned into a shareable card, making the app not only
        a flower identifier but also a small memory-making tool.
      </p>

      <h2>Key features</h2>

      <ul>
        <li>AI-powered flower photo recognition</li>
        <li>Flower name and flower meaning explanation</li>
        <li>Flower story generation</li>
        <li>Polaroid-style flower card creation</li>
        <li>Mobile-friendly web app</li>
        <li>No app store installation required</li>
      </ul>

      <h2>Why it was created</h2>

      <p>
        Mom Is Flower was created by BamnamuLab as a small AI web app for
        everyday discovery. The idea began with a simple question: “What is the
        name of this flower?”
      </p>

      <p>
        Instead of only giving a technical answer, the app tries to connect the
        flower name with memory, emotion, and storytelling.
      </p>

      <h2>Project information</h2>

      <ul>
        <li>Project name: Mom Is Flower</li>
        <li>Developer: BamnamuLab</li>
        <li>Type: AI web app / PWA</li>
        <li>Main topic: Flower identification and flower cards</li>
        <li>Primary language: Korean</li>
      </ul>

      <h2>Links</h2>

      <ul>
        <li>
          <a href={serviceUrls.momIsFlower} target="_blank" rel="noopener noreferrer">
            Open Mom Is Flower · momisflower.com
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
        <strong>엄마는꽃</strong>은 꽃 사진을 올리면 AI가 꽃 이름과 꽃말을
        알려주고, 그 결과를 감성적인 꽃 카드로 만들 수 있는 웹앱입니다.
      </p>

      <p>
        길가에서 만난 들꽃, 산책 중 발견한 꽃, 여행지에서 본 꽃의 이름이 궁금할
        때 사용할 수 있습니다.
      </p>
    </main>
  );
}
