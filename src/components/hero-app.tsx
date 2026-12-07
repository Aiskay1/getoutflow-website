"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "./ui";

/* Hero product shot as a live demo, after pewbeam.com's hero. Only the Communities screen is
   interactive: filters filter, rows open the drawer, Draft pitch / Copy / Mark as sent work.
   All sample data (NursesFlow). Nothing leaves the page. */

type Status = "New" | "Contacted" | "Replied" | "Partner";
type Activity = "Very active" | "Active" | "Growing";

type Community = {
  name: string;
  platform: string;
  size: string;
  activity: Activity;
  fit: number;
  measured: string;
  why: string[];
  rules: string;
  persona: string;
};

const communities: Community[] = [
  {
    name: "#nursingstudent",
    platform: "TikTok",
    size: "210k",
    activity: "Very active",
    fit: 94,
    measured: "2 Dec",
    why: ["Daily posts about clinicals and exams", "Members ask where to buy study kits", "Lagos and Abuja nursing schools"],
    rules: "Promotions need admin approval first",
    persona: "Final-year students",
  },
  {
    name: "Lagos Mums Network",
    platform: "Facebook",
    size: "48k",
    activity: "Active",
    fit: 88,
    measured: "1 Dec",
    why: ["Parents share gift ideas for graduating children", "Weekly ‘small business Friday’ thread", "Most members live in Lagos"],
    rules: "Business posts only on Fridays",
    persona: "Parents of students",
  },
  {
    name: "NaijaStudentHub",
    platform: "Telegram",
    size: "19k",
    activity: "Growing",
    fit: 83,
    measured: "30 Nov",
    why: ["Past questions shared every exam season", "Nursing has its own topic thread", "Channel owner runs paid shout-outs"],
    rules: "Paid shout-outs through the owner",
    persona: "Final-year students",
  },
  {
    name: "r/NursingNigeria",
    platform: "Reddit",
    size: "12k",
    activity: "Active",
    fit: 81,
    measured: "29 Nov",
    why: ["Long threads on exam prep", "Members trust honest product reviews", "Mix of students and lecturers"],
    rules: "Self-promotion once a month, flaired",
    persona: "Lecturers",
  },
  {
    name: "@studentnursesng",
    platform: "Instagram",
    size: "64k",
    activity: "Growing",
    fit: 72,
    measured: "28 Nov",
    why: ["Study-with-me reels get high saves", "Audience skews first and second year"],
    rules: "Collabs through DM only",
    persona: "Final-year students",
  },
  {
    name: "Med & Nursing Hub",
    platform: "X",
    size: "8k",
    activity: "Active",
    fit: 61,
    measured: "27 Nov",
    why: ["Healthcare news and job posts", "Fewer students than other picks"],
    rules: "No direct ads in the community",
    persona: "Lecturers",
  },
];

type Person = { name: string; role: string; community: string; reach: string; clicks: number };
const people: Person[] = [
  { name: "Ada Nwosu", role: "Creator", community: "#nursingstudent", reach: "210k", clicks: 0 },
  { name: "Kemi Bello", role: "Group admin", community: "Lagos Mums Network", reach: "48k", clicks: 0 },
  { name: "Tolu Adeyemi", role: "Channel owner", community: "NaijaStudentHub", reach: "19k", clicks: 0 },
  { name: "Chidi Okafor", role: "Moderator", community: "r/NursingNigeria", reach: "12k", clicks: 0 },
  { name: "Amaka Nwankwo", role: "Creator", community: "@studentnursesng", reach: "64k", clicks: 42 },
  { name: "Femi Balogun", role: "Community lead", community: "Med & Nursing Hub", reach: "8k", clicks: 0 },
];

const startStatus: Record<string, Status> = {
  "Ada Nwosu": "Contacted",
  "Kemi Bello": "Replied",
  "Tolu Adeyemi": "Contacted",
  "Chidi Okafor": "New",
  "Amaka Nwankwo": "Partner",
  "Femi Balogun": "New",
};

const platforms = ["All", "TikTok", "Instagram", "Facebook", "Telegram", "Reddit", "X"];
const activityDot: Record<Activity, string> = { "Very active": "bg-done", Active: "bg-fg-3", Growing: "bg-working" };
const statusDot: Record<Status, string> = { New: "bg-fg-disabled", Contacted: "bg-fg-3", Replied: "bg-working", Partner: "bg-done" };

function pitchFor(c: Community) {
  const runner = people.find((p) => p.community === c.name);
  return `Hi ${runner?.name.split(" ")[0] ?? "there"}, I run NursesFlow: revision kits for final-year nursing students. Your ${c.platform} community keeps asking where to find good exam prep, so I’d love to send you a free kit and a code your members can use. Open to a quick chat?`;
}

/* ---------- small pieces ---------- */

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(id);
    window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 1600);
  };
  return { copied, copy };
}

function Title({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-[20px] leading-7 font-medium tracking-[-0.01em]">{title}</p>
        <p className="text-[14px] leading-5 text-fg-3">{sub}</p>
      </div>
      {children}
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-1 flex-col gap-1.5 rounded-[12px] border border-line-subtle bg-surface-inner px-3.5 py-3">
      <p className="text-[12px] leading-4 text-fg-3">{k}</p>
      <p className="text-[20px] leading-7 font-medium tracking-[-0.01em]">{v}</p>
    </div>
  );
}

function Small({ children, onClick, primary }: { children: ReactNode; onClick?: () => void; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12px] leading-4 font-medium transition-colors ${
        primary ? "bg-brand text-white hover:bg-brand-hover" : "bg-btn-secondary text-fg-2 hover:bg-btn-secondary-hover hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3 uppercase">{children}</p>;
}

function Head({ cols }: { cols: [string, string][] }) {
  return (
    <div className="flex items-center gap-4 border-b border-line-subtle px-1 py-2 text-[12px] leading-4 text-fg-3">
      {cols.map(([label, w]) => (
        <span key={label} className={w}>
          {label}
        </span>
      ))}
    </div>
  );
}

function StatusTag({ s }: { s: Status }) {
  return (
    <span className="flex items-center gap-1.5 text-[14px] leading-5 text-fg-2">
      <span className={`size-1.5 rounded-full ${statusDot[s]}`} />
      {s}
    </span>
  );
}

/* ---------- views ---------- */

function CommunityRow({ c, selected, onClick }: { c: Community; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-center gap-4 border-b border-line-subtle px-1 py-[11px] text-left transition-colors ${
        selected ? "bg-raised" : "hover:bg-[rgb(19_18_17/0.6)]"
      }`}
    >
      <span className="flex-1 truncate text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{c.name}</span>
      <span className="hidden w-[90px] text-[14px] leading-5 text-fg-2 sm:block">{c.platform}</span>
      <span className="hidden w-[70px] text-[14px] leading-5 text-fg-2 sm:block">{c.size}</span>
      <span className="hidden w-[100px] items-center md:flex gap-1.5 text-[14px] leading-5 text-fg-2">
        <span className={`size-1.5 rounded-full ${activityDot[c.activity]}`} />
        {c.activity}
      </span>
      <span className="w-[50px]">
        <span
          className={`rounded-[6px] px-[7px] py-0.5 text-[16px] leading-[22px] font-semibold ${
            c.fit >= 80 ? "bg-brand-tint text-fg-brand" : "bg-btn-secondary text-fg-2"
          }`}
        >
          {c.fit}
        </span>
      </span>
    </button>
  );
}

function GroupLabel({ children }: { children: string }) {
  return (
    <p className="pt-3.5 pb-1.5 pl-1 text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-brand uppercase">
      {children}
    </p>
  );
}

function Communities({ selected, onSelect }: { selected: string; onSelect: (n: string) => void }) {
  const [platform, setPlatform] = useState("All");
  const shown = communities.filter((c) => platform === "All" || c.platform === platform);
  const top = shown.filter((c) => c.fit >= 80);
  const worth = shown.filter((c) => c.fit < 80);
  return (
    <>
      <Title title="Communities" sub="Ranked by fit for Final-year nursing students" />
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:flex">
        <Stat k="Top matches" v="12" />
        <Stat k="Combined reach" v="1.2M" />
        <Stat k="Gatekeepers found" v="34" />
        <Stat k="Best platform" v="TikTok" />
      </div>
      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0" role="group" aria-label="Filter by platform">
        {platforms.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={platform === p}
            onClick={() => setPlatform(p)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-[14px] leading-5 transition-colors ${
              platform === p
                ? "bg-btn-secondary text-fg"
                : "border border-line-subtle bg-surface-inner text-fg-2 hover:border-line-strong hover:text-fg"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="flex flex-col">
        <Head cols={[["Community", "flex-1"], ["Platform", "hidden sm:block w-[90px]"], ["Size", "hidden sm:block w-[70px]"], ["Activity", "hidden md:block w-[100px]"], ["Fit", "w-[50px]"]]} />
        {top.length > 0 && <GroupLabel>Top matches · 80+</GroupLabel>}
        {top.map((c) => (
          <CommunityRow key={c.name} c={c} selected={selected === c.name} onClick={() => onSelect(c.name)} />
        ))}
        {worth.length > 0 && <GroupLabel>Worth a look · 55–79</GroupLabel>}
        {worth.map((c) => (
          <CommunityRow key={c.name} c={c} selected={selected === c.name} onClick={() => onSelect(c.name)} />
        ))}
      </div>
    </>
  );
}

/* ---------- drawer (communities) ---------- */

function DrawerBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Drawer({ c, status, pitch }: { c: Community; status: Record<string, Status>; pitch: (name: string) => void }) {
  const [drafting, setDrafting] = useState(false);
  const { copied, copy } = useCopy();
  const runners = people.filter((p) => p.community === c.name);
  const lead = runners[0];
  const sent = lead && status[lead.name] !== "New";
  const text = pitchFor(c);
  return (
    <div className="flex w-full shrink-0 flex-col gap-[18px] border-t border-line bg-surface-inner px-4 pt-5 pb-6 sm:px-5 lg:w-[330px] lg:overflow-y-auto lg:border-t-0 lg:border-l lg:pt-[22px]">
      <div className="flex flex-col gap-1">
        <p className="text-[20px] leading-7 font-medium tracking-[-0.01em]">{c.name}</p>
        <p className="text-[12px] leading-4 text-fg-3">
          {c.platform} · {c.size} followers · measured {c.measured}
        </p>
      </div>
      <div className="flex items-center gap-2.5 rounded-[10px] bg-brand-tint px-3 py-2.5">
        <span className="text-[20px] leading-7 font-medium text-fg-brand">{c.fit}</span>
        <span className="text-[14px] leading-5">{c.fit >= 80 ? "Top match for your main customer group" : "Worth a look for a smaller group"}</span>
      </div>
      {drafting ? (
        <DrawerBlock label={`Pitch to ${lead?.name ?? "the admin"}`}>
          <p className="rounded-[10px] border border-line bg-raised p-3 text-[14px] leading-5 text-fg-2">{text}</p>
          <span className="flex gap-2">
            <Small onClick={() => copy("pitch", text)}>
              {copied === "pitch" ? <Check className="size-3.5 text-done" /> : <Copy className="size-3.5" />}
              {copied === "pitch" ? "Copied" : "Copy"}
            </Small>
            {lead &&
              (sent ? (
                <span className="inline-flex h-7 items-center gap-1.5 text-[12px] leading-4 text-fg-3">
                  <Check className="size-3.5 text-done" /> In outreach
                </span>
              ) : (
                <Small primary onClick={() => pitch(lead.name)}>
                  Mark as sent
                </Small>
              ))}
            <Small onClick={() => setDrafting(false)}>Back</Small>
          </span>
        </DrawerBlock>
      ) : (
        <>
          <DrawerBlock label="Why it fits">
            {c.why.map((t) => (
              <p key={t} className="flex gap-2 text-[14px] leading-5 text-fg-2">
                <Check className="mt-0.5 size-4 shrink-0 text-fg-brand" strokeWidth={2} />
                {t}
              </p>
            ))}
          </DrawerBlock>
          <DrawerBlock label="Rules to know">
            <p className="text-[14px] leading-5 text-fg-2">{c.rules}</p>
          </DrawerBlock>
          <DrawerBlock label="Matches">
            <span className="self-start rounded-full bg-brand-tint px-2 py-[3px] text-[14px] leading-5 text-fg-brand">{c.persona}</span>
          </DrawerBlock>
          <DrawerBlock label="Who runs it">
            {runners.map((p) => (
              <div key={p.name} className="flex items-center gap-2.5">
                <span className="size-7 rounded-full bg-btn-secondary" />
                <span className="flex flex-1 flex-col">
                  <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{p.name}</span>
                  <span className="text-[12px] leading-4 text-fg-3">
                    {p.role} · {p.reach}
                  </span>
                </span>
                <StatusTag s={status[p.name]} />
              </div>
            ))}
          </DrawerBlock>
          <button
            type="button"
            onClick={() => setDrafting(true)}
            className="inline-flex h-9 items-center gap-2 self-start rounded-full bg-brand px-4 text-[12px] leading-[14px] font-semibold tracking-[0.04em] text-white uppercase transition-colors hover:bg-brand-hover"
          >
            Draft pitch
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </>
      )}
    </div>
  );
}

/* ---------- shell ---------- */

const nav: { group: string; items: string[] }[] = [
  { group: "FIND", items: ["Home", "Personas", "Communities", "Gatekeepers"] },
  { group: "REACH", items: ["Outreach", "Posts", "Partners", "Pitch brief"] },
];

/* Only the Communities screen is live: filters, rows, drawer, Draft pitch, Copy, Mark as sent.
   The sidebar is a picture of the app, not navigation. */
export function HeroApp() {
  const [selected, setSelected] = useState(communities[0].name);
  const [status, setStatus] = useState<Record<string, Status>>(startStatus);
  const pitch = (name: string) => setStatus((st) => ({ ...st, [name]: "Contacted" }));
  const waiting = Object.values(status).filter((s) => s === "Contacted" || s === "Replied").length;
  const community = communities.find((c) => c.name === selected) ?? communities[0];

  return (
    <div
      role="region"
      aria-label="Try the GetOutflow app with sample data"
      className="w-full rounded-[20px] border border-line-brand bg-[rgb(12_11_11/0.55)] p-1.5 backdrop-blur-md md:rounded-[28px] md:p-2.5"
    >
      <div className="flex flex-col overflow-hidden rounded-[15px] border border-line-subtle bg-surface lg:h-[660px] lg:flex-row lg:rounded-[19px]">
        {/* Sidebar (static) */}
        <div aria-hidden className="flex shrink-0 flex-col gap-1 border-b border-line-subtle px-3 pt-3 pb-2 lg:w-[220px] lg:border-r lg:border-b-0 lg:px-4 lg:pt-5 lg:pb-0">
          <span className="hidden lg:block">
            <Logo size={23.8} />
          </span>
          <div className="flex w-full items-center gap-2 rounded-[10px] border border-line bg-surface-inner px-2.5 py-2">
            <span className="grid size-[22px] place-items-center rounded-[6px] bg-brand-tint text-[12px] leading-4 text-fg-brand">N</span>
            <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">NursesFlow</span>
          </div>
          <div className="hidden h-4 lg:block" />
          <div className="-mx-3 flex gap-1 overflow-x-auto px-3 pt-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pt-0">
            {nav.map((g) => (
              <div key={g.group} className="contents lg:flex lg:flex-col lg:gap-1">
                <p className="hidden pt-3 pb-1 pl-2.5 text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3 lg:block">{g.group}</p>
                {g.items.map((label) => (
                  <span
                    key={label}
                    className={`flex shrink-0 items-center gap-2 rounded-[8px] px-2.5 py-2 text-[14px] leading-5 whitespace-nowrap lg:w-full ${
                      label === "Communities" ? "bg-btn-secondary text-fg" : "text-fg-2"
                    }`}
                  >
                    <span className="flex-1">{label}</span>
                    {label === "Outreach" && waiting > 0 && (
                      <span className="rounded-full bg-brand px-2 py-[3px] text-[12px] leading-4 text-white">{waiting}</span>
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Main: Communities */}
        <div className="flex min-w-0 flex-1 flex-col gap-5 px-4 pt-5 pb-6 sm:px-7 lg:overflow-y-auto lg:pt-6">
          <Communities selected={selected} onSelect={setSelected} />
        </div>

        <Drawer key={community.name} c={community} status={status} pitch={pitch} />
      </div>
    </div>
  );
}
