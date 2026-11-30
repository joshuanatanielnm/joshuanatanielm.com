import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { DownloadResumeButton } from "@/components/sections/resume/download-resume-button";
import { Reveal } from "@/components/motion/reveal";
import { defaultMetadata } from "@/site.config";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${defaultMetadata.title}`,
};

/**
 * Pairs every entry heading (h3) with the line right under it (dates and
 * location) in one `.entry-head` wrapper, so the two can share a row: title
 * on the left, dates on the right.
 */
function rehypeEntryHeads() {
  return (tree: any) => {
    const children: any[] = [];
    const nodes: any[] = tree.children;
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      if (node.type === "element" && node.tagName === "h3") {
        let j = i + 1;
        while (j < nodes.length && nodes[j].type !== "element") j++;
        const next = nodes[j];
        if (next && next.tagName === "p") {
          children.push({
            type: "element",
            tagName: "div",
            properties: { className: ["entry-head"] },
            children: [node, next],
          });
          i = j;
          continue;
        }
      }
      children.push(node);
    }
    tree.children = children;
  };
}

function getResumeMarkdown() {
  const filePath = path.join(process.cwd(), "content", "resume.md");
  return fs.readFileSync(filePath, "utf8");
}

export default function ResumePage() {
  const markdown = getResumeMarkdown();

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-12 print:max-w-none print:p-0">
      <Reveal className="flex justify-end mb-6 print:hidden">
        <DownloadResumeButton />
      </Reveal>
      <Reveal>
        <article
          className="
          resume-ats
          mx-auto max-w-3xl bg-card text-card-foreground font-sans
          rounded-[3px] shadow-sheet
          px-8 py-10 sm:px-12 sm:py-14
          print:max-w-none print:border-0 print:rounded-none print:shadow-none
        "
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeEntryHeads]}
          >
            {markdown}
          </ReactMarkdown>
        </article>
      </Reveal>
    </div>
  );
}
