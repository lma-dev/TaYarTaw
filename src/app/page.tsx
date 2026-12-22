"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, CalendarDays, HelpCircle, MessageSquare, Video } from "lucide-react";
import Link from "next/link";
import { LotusIcon } from "@/components/lotus-icon";
import { PetalFall } from "@/components/petal-fall";
import data from "./data.json";

export default function InvitationPage() {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const reduceMotion = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (stage === "open") heading.current?.focus({ preventScroll: true });
  }, [stage]);

  function openInvitation() {
    if (stage !== "closed") return;
    setStage(reduceMotion ? "open" : "opening");
  }

  return (
    <main className="invitation-site" lang="my">
      {stage !== "open" ? (
        <section className="invitation-cover" aria-label={data.invitationTitle}>
          <div className="cover-content">
            <h1 className="cover-title">{data.envelopeTitle}</h1>
            <button
              type="button"
              className={`envelope-button ${stage === "opening" ? "is-opening" : ""}`}
              onClick={openInvitation}
              disabled={stage === "opening"}
              aria-label={data.openInvitationLabel}
              aria-describedby="envelope-hint"
            >
              <span className="envelope" aria-hidden="true">
                <span className="envelope-back" />
                <span className="envelope-flap" />
                <motion.span
                  className="envelope-letter"
                  initial="sealed"
                  animate={stage === "opening" ? "revealed" : "sealed"}
                  variants={{ sealed: { y: 0 }, revealed: { y: "-75%" } }}
                  transition={{ delay: 0.48, duration: 0.72, ease: "easeInOut" }}
                  onAnimationComplete={(definition) => {
                    if (definition === "revealed") setStage("open");
                  }}
                >
                  <span className="envelope-letter-title">{data.envelopeTitle}</span>
                </motion.span>
                <span className="envelope-front" />
                <span className="envelope-seal"><LotusIcon className="seal-lotus" /></span>
              </span>
            </button>
            <p id="envelope-hint" className="envelope-caption">{data.envelopeHint}</p>
          </div>
        </section>
      ) : (
        <motion.div className="invitation-information" initial={{ opacity: reduceMotion ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65 }}>
          <PetalFall count={16} />
          <header className="information-hero">
            <div className="hero-copy">
              <div className="hero-emblem-row" aria-hidden="true">
                <span className="hero-emblem">
                  <LotusIcon className="hero-lotus" />
                </span>
              </div>
              <p className="invitation-eyebrow">{data.badgeText}</p>
              <h1 ref={heading} tabIndex={-1} className="teacher-name">
                <span className="teacher-honorific">{data.teacherTitle}</span>{" "}
                <span className="teacher-personal-name">{data.teacherName}</span>
              </h1>
              <p className="teacher-details">{data.subtitleDetail}<br />{data.monastery}</p>
              <a href="#invitation-details" className="hero-scroll" aria-label={data.eventDetailsLabel}><ArrowDown size={22} /></a>
            </div>
            <div className="bagan-scene" aria-hidden="true" />
          </header>

          <section id="invitation-details" className="invitation-intro">
            <div className="invitation-ornament" aria-hidden="true"><span />✦<span /></div>
            <h2>{data.invitationTitle}</h2>
            <p className="invitation-greeting">{data.greeting}</p>
            <p>{data.description}</p>
            <p>{data.invitation}</p>
          </section>

          <section className="event-details" aria-labelledby="schedule-title">
            <h2 id="schedule-title">{data.scheduleLabel}</h2>
            <div className="event-grid">
              <div className="event-item">
                <p className="event-label"><CalendarDays size={17} /> {data.dateLabel}</p>
                <p className="event-value">{data.date}</p>
                <p className="event-note">{data.day}</p>
              </div>
              {data.schedule.map((item) => (
                <div key={item.label} className="event-item">
                  <p className="event-label">{item.label}</p>
                  <p className="event-value">{item.time}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="meeting-section" aria-labelledby="meeting-title">
            <div className="invitation-ornament" aria-hidden="true"><span />✦<span /></div>
            <h2 id="meeting-title">{data.meetingLinksTitle}</h2>
            <div className="meeting-links">
              {data.meetingLinks.map((link) => (
                <a key={link.label} href={link.url} className={`meeting-link ${link.primary ? "primary" : ""}`}>
                  <Video size={20} />{link.label}
                </a>
              ))}
            </div>
            <div className="support-links">
              <a href={data.feedbackForm.url} target="_blank" rel="noopener noreferrer"><MessageSquare size={17} />{data.feedbackForm.label}</a>
              <Link href="/guide"><HelpCircle size={17} />{data.guideLabel}</Link>
            </div>
          </section>
        </motion.div>
      )}
    </main>
  );
}
