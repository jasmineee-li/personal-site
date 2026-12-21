import BlogList from "../components/BlogList";
import "./work.css";

type PaperLink = { label: string; href: string };

type Paper = {
  title: string;
  href: string;
  authors: string[];
  venue: string;
  year: number;
  tags?: string[];
  note?: string;
  links?: PaperLink[];
};

const papers: Paper[] = [
  {
    title: "AI Epistemic Risks: Emerging Mechanisms & Evidence",
    href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6873005",
    authors: [
      "Mick Yang",
      "Stephen Casper",
      "Jonathan Stray",
      "Jasmine Li",
      "Cameron Jones",
      "Anna Gausen",
      "et al.",
    ],
    venue: "SSRN",
    year: 2026,
    links: [
      {
        label: "paper",
        href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6873005",
      },
    ],
  },
  {
    title:
      "Automated Auditing: Expanding Independent Oversight of Frontier AI Companies",
    href: "https://automatedauditing.ai/",
    authors: ["Joshua C. Yang", "Catherine Ge-Wang", "and 45 others"],
    venue: "White paper",
    year: 2026,
    links: [
      { label: "website", href: "https://automatedauditing.ai/" },
      { label: "arXiv", href: "https://arxiv.org/abs/2612.23541" },
    ],
  },
  {
    title: "GLM-5.2 Risk Evaluation Report",
    href: "https://www.safer-ai.org/research/glm-5-2-evaluation-report",
    authors: [
      "Chinmayi Dixit*",
      "Jacob Davies*",
      "Jasmine Li",
      "Benedict Bruckamp",
      "Jack Kengott",
      "Henry Papadatos",
    ],
    venue: "SaferAI",
    year: 2026,
    links: [
      {
        label: "report",
        href: "https://www.safer-ai.org/research/glm-5-2-evaluation-report",
      },
    ],
  },
  {
    title:
      "WARP: Measuring and Mitigating Evaluation Awareness in Browser-Agent Safety Benchmarks",
    href: "https://ashtonchew.com/papers/warp.pdf",
    authors: [
      "Jasmine Li*",
      "Ashton Chew*",
      "Maxwell Lin",
      "Eliot Krzysztof Jones",
      "Xiaohan Fu",
      "Andy Zou",
    ],
    venue: "ICML AI4Good Workshop",
    year: 2026,
    tags: ["Spotlight"],
    links: [
      { label: "pdf", href: "https://ashtonchew.com/papers/warp.pdf" },
      { label: "code", href: "https://github.com/jasmineee-li/warp" },
    ],
  },
  {
    title: "Eval Cooperativeness Mitigates Evaluation Gaming in LLMs",
    href: "/eval-coop-paper.pdf",
    authors: ["Jasmine Li", "Alex Turner"],
    venue: "FAR.AI Seoul Alignment Workshop",
    year: 2026,
    links: [
      { label: "pdf", href: "/eval-coop-paper.pdf" },
      { label: "blog", href: "https://turntrout.com/eval-cooperation" },
      { label: "code", href: "https://github.com/jasmineee-li/eval-awareness/" },
    ],
  },
  {
    title: "EigenBench: A Comparative Behavioral Measure of Value Alignment",
    href: "https://arxiv.org/abs/2509.01938",
    authors: [
      "Jonathn Chang",
      "Leonhard Piff",
      "Suvadip Sana",
      "Jasmine Li",
      "Lionel Levine",
    ],
    venue: "ICLR",
    year: 2026,
    tags: ["Oral"],
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2509.01938" }],
  },
  {
    title: "ProgressGym: Alignment with a Millennium of Moral Progress",
    href: "https://arxiv.org/abs/2406.20087",
    authors: [
      "Tianyi Qiu",
      "Yang Zhang",
      "Xuchuan Huang",
      "Jasmine Li",
      "Jiaming Ji",
      "Yaodong Yang",
    ],
    venue: "NeurIPS",
    year: 2024,
    tags: ["Spotlight"],
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2406.20087" }],
  },
  {
    title:
      "Measuring AI-Induced Disempowerment: A Framework and Proposed Metrics",
    href: "",
    authors: ["J.Q. Chooi*", "Jasmine Li*", "J. Lee*"],
    venue: "ACL EvalEval Workshop",
    year: 2026,
  },
  {
    title:
      "Scaling laws for contrastive activation addition with refusal mechanisms and Llama 2 models",
    href: "https://arxiv.org/abs/2507.11771",
    authors: [
      "Sheikh Abdur Raheem Ali",
      "Justin Xu",
      "Ivory Yang",
      "Jasmine Li",
      "Ayse Arslan",
      "Clark Benham",
    ],
    venue: "ICML NewInML Workshop",
    year: 2025,
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2507.11771" }],
  },
  {
    title:
      "Machining water through laser cutting of nanoparticle-encased water pancakes",
    href: "https://www.nature.com/articles/s41467-023-39574-3",
    authors: ["Jicheng Niu", "Wenjing Liu", "Jasmine Li", "et al."],
    venue: "Nature Communications",
    year: 2023,
    links: [
      { label: "paper", href: "https://www.nature.com/articles/s41467-023-39574-3" },
    ],
  },
  {
    title:
      "A three-dimensional paper-based isoelectric focusing device for direct analysis of proteins in physiological samples",
    href: "https://pubs.acs.org/doi/full/10.1021/acs.analchem.0c04883",
    authors: [
      "Jicheng Niu",
      "Zhihui Bao",
      "Zining Wei",
      "Jasmine Li",
      "Bin Gao",
      "Xiaofan Jiang",
      "Fei Li",
    ],
    venue: "Analytical Chemistry",
    year: 2021,
    links: [
      {
        label: "paper",
        href: "https://pubs.acs.org/doi/full/10.1021/acs.analchem.0c04883",
      },
    ],
  },
];

const inPreparation: Paper[] = [
  {
    title: "Open Problems in Technical AI Governance",
    href: "",
    authors: [
      "Anka Reuel*",
      "Jasmine Li*",
      "Laprevotte*",
      "Tran*",
      "Farhat*",
      "Wei*",
      "et al.",
    ],
    venue: "Forthcoming",
    year: 2027,
  },
];

const isMe = (author: string) => author.startsWith("Jasmine Li");

function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((a, i) => (
        <span key={i}>
          {isMe(a) ? <span className="entry-me">{a}</span> : a}
          {i < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </>
  );
}

const ext = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

function PaperEntry({ paper }: { paper: Paper }) {
  const metaParts: React.ReactNode[] = [
    <span key="venue" className="entry-venue">
      {paper.venue} {paper.year}
    </span>,
    ...(paper.tags ?? []).map((t) => <span key={t}>{t}</span>),
    ...(paper.links ?? []).map((l) => (
      <a key={l.href} href={l.href} {...ext(l.href)}>
        {l.label}
      </a>
    )),
  ];
  return (
    <li className="entry">
      {paper.href ? (
        <a href={paper.href} className="entry-title" {...ext(paper.href)}>
          {paper.title}
        </a>
      ) : (
        <span className="entry-title">{paper.title}</span>
      )}
      <p className="entry-meta">
        <Authors authors={paper.authors} />
      </p>
      <p className="entry-meta entry-line">
        {metaParts.map((part, i) => (
          <span key={i}>
            {i > 0 ? <span className="entry-sep">/</span> : null}
            {part}
          </span>
        ))}
      </p>
      {paper.note ? <p className="entry-meta">{paper.note}</p> : null}
    </li>
  );
}

export default function Work() {
  return (
    <div className="pt-6 pb-12 sm:pt-8 sm:pb-16">
      <section className="work-section">
        <h2 className="work-heading accent-font">Papers</h2>
        <ul className="entry-list">
          {papers.map((p) => (
            <PaperEntry key={p.title} paper={p} />
          ))}
        </ul>
        <h3 className="work-subheading">In preparation</h3>
        <ul className="entry-list">
          {inPreparation.map((p) => (
            <PaperEntry key={p.title} paper={p} />
          ))}
        </ul>
      </section>

      <section className="work-section" id="blog">
        <h2 className="work-heading accent-font scroll-mt-8">Blog</h2>
        <p className="mb-5">
          I write about AI at{" "}
          <a
            className="hyperlink italic"
            href="https://jasminexli.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            The J-Space
          </a>
          .
        </p>
        <BlogList />
      </section>

      {/* Media and Mentorship, hidden for now.
      <section className="work-section">
        <h2 className="work-heading accent-font">Media</h2>
        <ul className="entry-list">
          <li className="entry">
            <a
              href="https://www.theinformation.com/newsletters/ai-agenda/ai-evaluators-struggle-models-know-tested"
              className="entry-title"
              target="_blank"
              rel="noopener noreferrer"
            >
              AI Evaluators Struggle as Models Know They&apos;re Being Tested
            </a>
            <p className="entry-meta">The Information, AI Agenda</p>
          </li>
        </ul>
      </section>

      <section className="work-section">
        <h2 className="work-heading accent-font">Mentorship</h2>
        <ul className="entry-list">
          <li className="entry">
            <a
              href="https://www.securefrontier.ai/mentors"
              className="entry-title"
              target="_blank"
              rel="noopener noreferrer"
            >
              Frontier AI Security Residency
            </a>
            <p className="entry-meta">Mentor, Fall 2026</p>
          </li>
          <li className="entry">
            <a
              href="https://pathfinder.kairos-project.org/"
              className="entry-title"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pathfinder
            </a>
            <p className="entry-meta">Mentor</p>
          </li>
        </ul>
      </section>
      */}
    </div>
  );
}
