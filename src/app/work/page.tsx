import BlogList from "../components/BlogList";
import "./work.css";

type PaperLink = { label: string; href: string };

type Paper = {
  title: string;
  href: string;
  authors: string[];
  venue: string;
  note?: string;
  links?: PaperLink[];
};

const isMe = (author: string) => author.startsWith("Jasmine Li");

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
    venue: "SSRN, 2026",
    links: [
      {
        label: "SSRN",
        href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6873005",
      },
    ],
  },
  {
    title:
      "Automated Auditing: Expanding Independent Oversight of Frontier AI Companies",
    href: "https://automatedauditing.ai/",
    authors: [
      "Joshua C. Yang*",
      "Catherine Ge-Wang*",
      "…",
      "Jasmine Li",
      "…",
      "Jeff Wu",
      "Michiel A. Bakker",
    ],
    venue: "White paper, 2026",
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
    venue: "SaferAI, 2026",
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
    venue: "ICML 2026 AI4Good Workshop (Spotlight)",
    links: [
      { label: "pdf", href: "https://ashtonchew.com/papers/warp.pdf" },
      { label: "GitHub", href: "https://github.com/jasmineee-li/warp" },
    ],
  },
  {
    title: "Eval Cooperativeness Mitigates Evaluation Gaming in LLMs",
    href: "/eval-coop-paper.pdf",
    authors: ["Jasmine Li", "Alex Turner"],
    venue: "FAR.AI Seoul Alignment Workshop, 2026",
    links: [
      { label: "pdf", href: "/eval-coop-paper.pdf" },
      { label: "blog", href: "https://turntrout.com/eval-cooperation" },
      {
        label: "GitHub",
        href: "https://github.com/jasmineee-li/eval-awareness/",
      },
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
    venue: "ICLR 2026 (Oral, top 5%)",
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
    venue: "NeurIPS 2024 (Spotlight, top 10%)",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2406.20087" }],
  },
  {
    title:
      "Measuring AI-Induced Disempowerment: A Framework and Proposed Metrics",
    href: "",
    authors: ["J.Q. Chooi*", "Jasmine Li*", "J. Lee*"],
    venue: "ACL 2026 EvalEval Workshop",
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
    venue: "ICML 2025 NewInML Workshop",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2507.11771" }],
  },
  {
    title:
      "Machining water through laser cutting of nanoparticle-encased water pancakes",
    href: "https://www.nature.com/articles/s41467-023-39574-3",
    authors: ["Jicheng Niu", "Wenjing Liu", "Jasmine Li", "et al."],
    venue: "Nature Communications, 2023",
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
    venue: "Analytical Chemistry, 2021",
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
    venue: "2027, forthcoming",
    note: "Co-lead; lead author of the Verification section.",
  },
];

function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((a, i) => (
        <span key={i}>
          {isMe(a) ? <span className="me">{a}</span> : a}
          {i < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </>
  );
}

function PaperEntry({ paper }: { paper: Paper }) {
  const external = paper.href.startsWith("http");
  return (
    <li className="entry">
      {paper.href ? (
        <a
          href={paper.href}
          className="entry-title"
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {paper.title}
        </a>
      ) : (
        <span>{paper.title}</span>
      )}
      <p className="entry-meta">
        {paper.venue ? <span className="entry-venue">{paper.venue}</span> : null}
        {paper.note ? <> · {paper.note}</> : null}
        {paper.links && paper.links.length > 0 ? (
          <>
            {" "}
            <span className="entry-links">
              {paper.links.map((l, i) => (
                <span key={l.label}>
                  {i > 0 ? " " : ""}[
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.label}
                  </a>
                  ]
                </span>
              ))}
            </span>
          </>
        ) : null}
      </p>
      <p className="entry-meta entry-authors">
        <Authors authors={paper.authors} />
      </p>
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
        <p className="mb-5 leading-relaxed">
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
            <p className="entry-meta">
              <span className="entry-venue">The Information, AI Agenda</span>
            </p>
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
    </div>
  );
}
