import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import data from "../data.json";

const { guide } = data;

type GuideSectionProps = {
  marker: number | "?";
  title: string;
  children: ReactNode;
  contentClassName?: string;
};

function GuideSection({ marker, title, children, contentClassName = "space-y-3" }: GuideSectionProps) {
  return (
    <section className="mb-6 rounded-2xl border border-border bg-white overflow-hidden">
      <div className="flex items-center gap-3 border-b border-border px-5 py-3">
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white text-sm font-bold ${marker === "?" ? "bg-amber-500" : "bg-emerald-700"}`}>
          {marker}
        </span>
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      <div className={`px-5 py-4 ${contentClassName}`}>{children}</div>
    </section>
  );
}

const noticeStyles = {
  info: "bg-blue-50 border-blue-400 text-blue-800",
  warning: "bg-amber-50 border-amber-400 text-amber-800",
  success: "bg-emerald-50 border-emerald-400 text-emerald-800",
};

type Notice = { title: string; description: string };

function GuideNotice({ notice, tone }: { notice: Notice; tone: keyof typeof noticeStyles }) {
  return (
    <div className={`rounded-lg border-l-4 px-4 py-3 text-xs ${noticeStyles[tone]}`}>
      <p><strong>{notice.title}</strong> {notice.description}</p>
    </div>
  );
}

type InstructionPart = { text: string; bold?: boolean };

function GuideInstructions({ instructions }: { instructions: InstructionPart[][] }) {
  return (
    <ol className="space-y-2 pl-5 list-decimal text-sm text-muted-foreground">
      {instructions.map((instruction) => (
        <li key={instruction.map((part) => part.text).join("")}>
          {instruction.map((part, index) => (
            part.bold ? <strong key={index}>{part.text}</strong> : part.text
          ))}
        </li>
      ))}
    </ol>
  );
}

export default function GuidePage() {
  return (
    <main lang="my" className="relative min-h-screen bg-[oklch(0.95_0.005_250)] px-4 py-10">
      <div className="mx-auto w-full max-w-[600px] animate-fade-in">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-4" />
            {guide.homeLabel}
          </Link>
        </div>

        <header className="rounded-2xl bg-gradient-to-br from-emerald-800 to-emerald-700 px-8 py-10 text-center text-white mb-8">
          <p className="text-4xl mb-3" aria-hidden="true">🙏</p>
          <h1 className="text-xl font-bold mb-1">{guide.title}</h1>
        </header>

        <GuideSection marker={1} title={guide.website.title}>
          <p className="text-sm text-muted-foreground">{guide.website.description}</p>
          <div className="rounded-xl bg-emerald-50 border-2 border-dashed border-emerald-200 p-5 text-center">
            <p className="text-3xl mb-2" aria-hidden="true">📱</p>
            <p className="text-sm font-semibold text-emerald-800">{guide.website.instruction.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{guide.website.instruction.description}</p>
          </div>
          <GuideNotice notice={guide.website.notice} tone="info" />
        </GuideSection>

        <GuideSection marker={2} title={guide.schedule.title}>
          <p className="text-sm text-muted-foreground">{guide.schedule.description}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {data.schedule.map((item) => (
              <div key={item.label} className="rounded-xl bg-muted px-5 py-3 text-center">
                <p className="text-[10px] text-muted-foreground mb-1">{item.label}</p>
                <p className="text-2xl font-bold">{item.time}</p>
              </div>
            ))}
          </div>
          <GuideNotice notice={guide.schedule.notice} tone="info" />
        </GuideSection>

        <GuideSection marker={3} title={guide.meeting.title}>
          <p className="text-sm text-muted-foreground">{guide.meeting.description}</p>
          {guide.meeting.linkInstructions.map((instruction, index) => (
            <div key={instruction.title} className="rounded-xl bg-muted p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${index === 0 ? "bg-primary text-primary-foreground" : "bg-muted-foreground/20 text-foreground"}`}>
                  {index + 1}
                </span>
                <p className="text-sm font-semibold">{instruction.title}</p>
              </div>
              <p className="text-xs text-muted-foreground pl-8">{instruction.description}</p>
            </div>
          ))}
          <p className="text-sm text-muted-foreground font-medium">{guide.meeting.instructionsTitle}</p>
          <GuideInstructions instructions={guide.meeting.instructions} />
          <GuideNotice notice={guide.meeting.notice} tone="warning" />
        </GuideSection>

        <GuideSection marker={4} title={guide.etiquette.title}>
          <div className="rounded-xl bg-emerald-50 border-2 border-dashed border-emerald-200 p-4 space-y-3">
            {guide.etiquette.items.map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <div>
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </GuideSection>

        <GuideSection marker={5} title={guide.feedback.title}>
          <p className="text-sm text-muted-foreground">
            {guide.feedback.descriptionBeforeLabel}{" "}
            <strong>&quot;{data.feedbackForm.label}&quot;</strong>{" "}
            {guide.feedback.descriptionAfterLabel}
          </p>
          <GuideInstructions instructions={guide.feedback.instructions} />
          <GuideNotice notice={guide.feedback.notice} tone="success" />
        </GuideSection>

        <GuideSection marker="?" title={guide.troubleshooting.title} contentClassName="divide-y divide-border">
          {guide.troubleshooting.items.map((item) => (
            <div key={item.title} className="py-3 first:pt-0 last:pb-0">
              <p className="text-sm font-semibold mb-1">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </GuideSection>

        <footer className="text-center py-6">
          <p className="text-sm text-muted-foreground">{guide.footer.title}</p>
          <p className="text-xs text-muted-foreground/70 mt-1">{guide.footer.description}</p>
        </footer>
      </div>
    </main>
  );
}
