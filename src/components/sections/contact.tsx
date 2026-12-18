"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/data/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    if (!site.links.email) return;
    try {
      await navigator.clipboard.writeText(site.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const links = [
    site.links.email
      ? {
          href: `mailto:${site.links.email}`,
          label: "Email",
          detail: site.links.email,
          icon: Mail,
        }
      : null,
    {
      href: site.links.linkedin,
      label: "LinkedIn",
      detail: "Alizah Nasir",
      icon: Linkedin,
      external: true,
    },
  ].filter(Boolean) as Array<{
    href: string;
    label: string;
    detail: string;
    icon: typeof Mail;
    external?: boolean;
  }>;

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(29,107,255,0.16),transparent_58%)]" />
      <div className="section-grid pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Contact"
            title="Let’s talk about a project, collab, or opportunity."
            description={site.contactLine}
          />
        </Reveal>

        {site.links.email ? (
          <Reveal delay={0.04}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.links.email}`}
                data-cursor="SAY HI"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-strong)] whitespace-nowrap shrink-0"
              >
                Say Hi
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                data-cursor="COPY"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--foreground)] transition-colors duration-150 hover:border-white/30 whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--muted)]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.08}>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  data-cursor="OPEN"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--accent)]/50"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--accent-soft)]">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-[var(--muted)]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-[var(--foreground)]">
                        {item.detail}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
