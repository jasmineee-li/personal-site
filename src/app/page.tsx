"use client";
import "./page.css";
import { useState } from "react";
import Image from "next/image";

const footnotes = [
  {
    id: "persimmons",
    type: "text",
    caption: "good luck (柿柿如意); my grandfather's favorite fruit. ",
  },
  {
    id: "climbing",
    type: "image",
    image: "/assets/climb.png",
    caption: "i climbed this!",
  },
  {
    id: "camping",
    type: "image",
    image: "/assets/IMG_6149.JPG",
    caption: "Hiking in the Adirondacks, summer 2024",
  },
  {
    id: "people",
    type: "image",
    image: "/assets/IMG_5634.jpg",
    caption: "seattle 2026!",
  },
];

interface PersimmonPosition {
  id: number;
  x: number;
  y: number;
}

export default function Home() {
  const [activeFootnote, setActiveFootnote] = useState<string | null>(null);
  const [showPersimmons, setShowPersimmons] = useState(false);
  const [persimmonPositions, setPersimmonPositions] = useState<
    PersimmonPosition[]
  >([]);

  const handlePersimmonHover = (isHovering: boolean) => {
    if (isHovering) {
      // Generate random positions for persimmons
      const positions: PersimmonPosition[] = [];
      const count = 12; // Number of persimmons to show
      for (let i = 0; i < count; i++) {
        positions.push({
          id: i,
          x: Math.random() * 90 + 5, // 5% to 95% of viewport width
          y: Math.random() * 90 + 5, // 5% to 95% of viewport height
        });
      }
      setPersimmonPositions(positions);
      setShowPersimmons(true);
      setActiveFootnote("persimmons");
    } else {
      setShowPersimmons(false);
      setActiveFootnote(null);
    }
  };

  return (
    <div className="pt-6 pb-12 sm:pt-8 sm:pb-16 content-with-sidebar">
      {/* Main Content */}
      <div className="main-content-area">
        <Image
          src="/photos/jasmine-square.jpg"
          alt="Jasmine laughing, in a redwood forest"
          width={180}
          height={180}
          priority
          className="intro-photo"
        />
        <p className="mb-4">
          Hi, I&apos;m Jasmine! I work on AI policy.
        </p>

        <p className="mb-2">Now:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            Researching{" "}
            <a
              className="hyperlink"
              href="https://firstscattering.com/p/the-compute-verification-post"
              target="_blank"
              rel="noopener noreferrer"
            >
              compute
            </a>{" "}
            <a
              className="hyperlink"
              href="https://jasminexli.substack.com/p/verifying-a-datacenter-is-not-that"
              target="_blank"
              rel="noopener noreferrer"
            >
              verification
            </a>
            ,{" "}
            <a
              className="hyperlink"
              href="https://jasminexli.substack.com/p/ai-safety-in-china-a-primer"
              target="_blank"
              rel="noopener noreferrer"
            >
              China&apos;s AI landscape
            </a>
            , and AI{" "}
            <a
              className="hyperlink"
              href="https://automatedauditing.ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              auditing
            </a>
            .
          </li>
          <li>
            Writing about AI &amp; China at{" "}
            <a
              className="hyperlink italic"
              href="https://jasminexli.substack.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              The J-Space
            </a>
            .
          </li>
          <li>
            Running{" "}
            <a
              className="hyperlink"
              href="https://aistranslate.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Babel Translation
            </a>
            .
          </li>
        </ul>

        <p className="mb-2">Previously:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            Did lots of fun ML safety research:{" "}
            <a
              className="hyperlink"
              href="https://turntrout.com/eval-cooperation"
              target="_blank"
              rel="noopener noreferrer"
            >
              evaluation cooperativeness
            </a>{" "}
            (
            <a
              className="hyperlink"
              href="https://www.matsprogram.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              MATS
            </a>
            ),{" "}
            <a
              className="hyperlink"
              href="https://ashtonchew.com/papers/warp.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              agent security
            </a>{" "}
            (
            <a
              className="hyperlink"
              href="https://www.grayswan.ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gray Swan AI
            </a>
            ), AI honesty (
            <a
              className="hyperlink"
              href="https://www.safe.ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Center for AI Safety
            </a>
            ), value alignment (
            <a
              className="hyperlink"
              href="https://arxiv.org/abs/2406.20087"
              target="_blank"
              rel="noopener noreferrer"
            >
              NeurIPS
            </a>
            ,{" "}
            <a
              className="hyperlink"
              href="https://arxiv.org/abs/2509.01938"
              target="_blank"
              rel="noopener noreferrer"
            >
              ICLR
            </a>
            ).
          </li>
          <li>
            Studied CS and English at Cornell, where I founded{" "}
            <a
              className="hyperlink"
              href="https://cornell-aia.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cornell AI Alignment
            </a>{" "}
            and Cornell&apos;s{" "}
            <a
              className="hyperlink"
              href="https://cornell-aia.org/programs/cs1998"
              target="_blank"
              rel="noopener noreferrer"
            >
              first ML safety course
            </a>
            .
          </li>
          <li>
            In my past life I was a chemistry gal -- I loved tinkering with
            microfluidics and published in{" "}
            <a
              className="hyperlink italic"
              href="https://www.nature.com/articles/s41467-023-39574-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nature Communications
            </a>{" "}
            and{" "}
            <a
              className="hyperlink italic"
              href="https://pubs.acs.org/doi/full/10.1021/acs.analchem.0c04883"
              target="_blank"
              rel="noopener noreferrer"
            >
              Analytical Chemistry
            </a>
            .
          </li>
        </ul>

        <p className="mb-2">Other:</p>
        <ul className="list-disc pl-6 mb-4 space-y-1">
          <li>
            Lover of mountain climbing, writing, skydiving,{" "}
            <span
              className={`hoverable-footnote ${
                activeFootnote === "persimmons" ? "active" : ""
              }`}
              onMouseEnter={() => handlePersimmonHover(true)}
              onMouseLeave={() => handlePersimmonHover(false)}
            >
              persimmons
            </span>
            , and San Francisco.
          </li>
          <li>Proud third-culture kid 🌎</li>
        </ul>

        <p className="mb-4">
          Please reach out and say hi (
          <span className="whitespace-nowrap italic">
            jasmine xinze li [at] gmail [dot] com
          </span>
          )!
        </p>
      </div>

      {/* Sidebar with Footnotes */}
      <aside className="sidebar-footnotes">
        {footnotes.map((footnote) => (
          <div
            key={footnote.id}
            className={`footnote-item ${
              activeFootnote === footnote.id ? "active" : ""
            }`}
          >
            {footnote.type === "image" && footnote.image ? (
              <>
                <Image
                  src={footnote.image}
                  alt={footnote.caption}
                  className="footnote-image"
                  width={280}
                  height={210}
                  quality={85}
                />
                <p className="footnote-caption">{footnote.caption}</p>
              </>
            ) : (
              <p className="footnote-text">{footnote.caption}</p>
            )}
          </div>
        ))}
      </aside>

      {/* Persimmon animation overlay */}
      {showPersimmons && (
        <div className="persimmon-overlay">
          {persimmonPositions.map((pos) => (
            <Image
              key={pos.id}
              src="/assets/persimmon.png"
              alt="Persimmon"
              className="floating-persimmon"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
              }}
              width={60}
              height={60}
            />
          ))}
        </div>
      )}
    </div>
  );
}
