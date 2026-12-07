"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "./ui";

/* Hero product shot as a live demo, after pewbeam.com's hero: every sidebar item opens its view,
   filters filter, rows open the drawer, and pitching someone moves them through Outreach.
   All sample data (NursesFlow). Nothing leaves the page. */

type View = "home" | "personas" | "communities" | "gatekeepers" | "outreach" | "posts" | "partners" | "brief";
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
const platformOf = (community: string) => communities.find((c) => c.name === community)?.platform ?? "";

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

function Home({ status, go }: { status: Record<string, Status>; go: (v: View) => void }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const replied = Object.values(status).filter((s) => s === "Replied").length;
  const partners = Object.values(status).filter((s) => s === "Partner").length;
  const tasks: [string, string, View][] = [
    ["Reply to Kemi Bello", "Lagos Mums Network · replied yesterday", "outreach"],
    ["Pitch Chidi Okafor", "r/NursingNigeria · fit 81", "gatekeepers"],
    ["Post in #nursingstudent", "Draft ready · TikTok", "posts"],
    ["Review your pitch brief", "Used in every draft", "brief"],
  ];
  return (
    <>
      <Title title="Good morning" sub="Here’s what moved for NursesFlow this week" />
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:flex">
        <Stat k="Communities found" v="38" />
        <Stat k="Replies waiting" v={String(replied)} />
        <Stat k="Partners" v={String(partners)} />
        <Stat k="Clicks from partners" v="42" />
      </div>
      <div className="flex flex-col">
        <Label>Next steps</Label>
        <div className="mt-2 flex flex-col">
          {tasks.map(([t, sub, v]) => (
            <div key={t} className="flex items-center gap-3 border-b border-line-subtle px-1 py-3">
              <button
                type="button"
                aria-pressed={!!done[t]}
                aria-label={`Mark “${t}” done`}
                onClick={() => setDone((d) => ({ ...d, [t]: !d[t] }))}
                className={`grid size-5 shrink-0 place-items-center rounded-[6px] border transition-colors ${
                  done[t] ? "border-brand bg-brand" : "border-line-strong hover:border-fg-3"
                }`}
              >
                {done[t] && <Check className="size-3.5 text-white" strokeWidth={2.5} />}
              </button>
              <span className="flex flex-1 flex-col">
                <span className={`text-[16px] leading-[22px] font-semibold tracking-[-0.005em] ${done[t] ? "text-fg-3 line-through" : ""}`}>
                  {t}
                </span>
                <span className="text-[12px] leading-4 text-fg-3">{sub}</span>
              </span>
              <Small onClick={() => go(v)}>
                Open <ArrowRight className="size-3.5" />
              </Small>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const personas = [
  { name: "Final-year students", share: 52, who: "Ages 21–25 · Lagos, Abuja, Enugu", need: "Buy kits a month before clinical exams", main: true },
  { name: "Parents of students", share: 30, who: "Ages 45–60 · mostly Lagos", need: "Gift a kit when a child starts final year" },
  { name: "Lecturers", share: 18, who: "Nursing schools and colleges", need: "Order kits in bulk for a class" },
];

function Personas({ go }: { go: (v: View) => void }) {
  const [sel, setSel] = useState(personas[0].name);
  return (
    <>
      <Title title="Personas" sub="Built from your two-minute chat and your website" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {personas.map((p) => {
          const on = sel === p.name;
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => setSel(p.name)}
              className={`flex flex-col gap-3 rounded-[14px] border p-4 text-left transition-colors ${
                on ? "border-[rgb(255_90_54/0.4)] bg-raised" : "border-line-subtle bg-surface-inner hover:border-line-strong"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{p.name}</span>
                {p.main && <span className="rounded-full bg-brand-tint px-2 py-[3px] text-[12px] leading-4 text-fg-brand">Main</span>}
              </span>
              <span className="font-serif text-[40px] leading-[40px]">{p.share}%</span>
              <span className="h-1 w-full overflow-hidden rounded-full bg-btn-secondary">
                <span className="block h-full rounded-full bg-fg-brand" style={{ width: `${p.share}%` }} />
              </span>
              <span className="text-[12px] leading-4 text-fg-3">of likely buyers</span>
            </button>
          );
        })}
      </div>
      {personas
        .filter((p) => p.name === sel)
        .map((p) => (
          <div key={p.name} className="flex flex-col items-start gap-4 rounded-[14px] border border-line-subtle bg-surface-inner p-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex flex-1 flex-col gap-1">
              <Label>Who they are</Label>
              <p className="text-[14px] leading-5 text-fg-2">{p.who}</p>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <Label>Why they buy</Label>
              <p className="text-[14px] leading-5 text-fg-2">{p.need}</p>
            </div>
            <Small primary onClick={() => go("communities")}>
              See communities <ArrowRight className="size-3.5" />
            </Small>
          </div>
        ))}
    </>
  );
}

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

function Gatekeepers({ status, pitch }: { status: Record<string, Status>; pitch: (name: string) => void }) {
  return (
    <>
      <Title title="Gatekeepers" sub="The people who run your best communities" />
      <div className="flex flex-col">
        <Head cols={[["Name", "flex-1"], ["Community", "hidden md:block w-[170px]"], ["Platform", "hidden sm:block w-[90px]"], ["Reach", "hidden sm:block w-[60px]"], ["Status", "hidden sm:block w-[100px]"], ["", "w-[96px]"]]} />
        {people.map((p) => {
          const s = status[p.name];
          return (
            <div key={p.name} className="flex items-center gap-4 border-b border-line-subtle px-1 py-[11px]">
              <span className="flex flex-1 items-center gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-btn-secondary text-[12px] leading-4 text-fg-2">
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="flex flex-col">
                  <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{p.name}</span>
                  <span className="text-[12px] leading-4 text-fg-3">{p.role}</span>
                </span>
              </span>
              <span className="hidden w-[170px] truncate text-[14px] leading-5 text-fg-2 md:block">{p.community}</span>
              <span className="hidden w-[90px] text-[14px] leading-5 text-fg-2 sm:block">{platformOf(p.community)}</span>
              <span className="hidden w-[60px] text-[14px] leading-5 text-fg-2 sm:block">{p.reach}</span>
              <span className="hidden w-[100px] sm:block">
                <StatusTag s={s} />
              </span>
              <span className="flex w-[96px] justify-end">
                {s === "New" ? (
                  <Small primary onClick={() => pitch(p.name)}>
                    Mark sent
                  </Small>
                ) : (
                  <span className="text-[12px] leading-4 text-fg-3">In outreach</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

const columns: { s: Status; next?: [Status, string] }[] = [
  { s: "Contacted", next: ["Replied", "They replied"] },
  { s: "Replied", next: ["Partner", "Make partner"] },
  { s: "Partner" },
];

function Outreach({ status, move }: { status: Record<string, Status>; move: (name: string, s: Status) => void }) {
  return (
    <>
      <Title title="Outreach" sub="Everyone you’ve pitched, by where they are" />
      <div className="grid flex-1 grid-cols-1 gap-3 pb-2 sm:grid-cols-3 sm:pb-6">
        {columns.map(({ s, next }) => {
          const list = people.filter((p) => status[p.name] === s);
          return (
            <div key={s} className="flex flex-col gap-2 rounded-[14px] border border-line-subtle bg-surface-inner p-3">
              <p className="flex items-center gap-1.5 px-1 pb-1 text-[14px] leading-5 text-fg-2">
                <span className={`size-1.5 rounded-full ${statusDot[s]}`} />
                {s}
                <span className="ml-auto text-fg-3">{list.length}</span>
              </p>
              {list.map((p) => (
                <div key={p.name} className="flex flex-col gap-2.5 rounded-[10px] border-[0.5px] border-line bg-raised p-3">
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{p.name}</span>
                    <span className="text-[12px] leading-4 text-fg-3">
                      {p.role} · {p.community}
                    </span>
                  </span>
                  {next ? (
                    <span className="flex">
                      <Small onClick={() => move(p.name, next[0])}>
                        {next[1]} <ArrowRight className="size-3.5" />
                      </Small>
                    </span>
                  ) : (
                    <span className="self-start rounded-full bg-brand-tint px-2 py-[3px] text-[12px] leading-4 text-fg-brand">
                      {p.clicks} clicks
                    </span>
                  )}
                </div>
              ))}
              {list.length === 0 && <p className="px-1 py-6 text-center text-[12px] leading-4 text-fg-3">Nobody here yet</p>}
            </div>
          );
        })}
      </div>
    </>
  );
}

const posts = [
  {
    where: "#nursingstudent · TikTok",
    text: "POV: it’s 4 weeks to your final clinical exam and you finally found a kit with every past question sorted by topic.",
  },
  {
    where: "Lagos Mums Network · Facebook",
    text: "Small business Friday: we make revision kits for final-year nursing students. A thoughtful gift for the nurse-to-be in your house.",
  },
  {
    where: "r/NursingNigeria · Reddit",
    text: "We built a revision kit after talking to 40 final-year students. Happy to send three free ones for honest reviews.",
  },
];

function Posts() {
  const { copied, copy } = useCopy();
  return (
    <>
      <Title title="Posts" sub="Drafted for each community’s rules and tone" />
      <div className="flex flex-col gap-3">
        {posts.map((p) => (
          <div key={p.where} className="flex flex-col gap-3 rounded-[14px] border border-line-subtle bg-surface-inner p-4">
            <span className="flex items-center justify-between">
              <Label>{p.where}</Label>
              <Small onClick={() => copy(p.where, p.text)}>
                {copied === p.where ? <Check className="size-3.5 text-done" /> : <Copy className="size-3.5" />}
                {copied === p.where ? "Copied" : "Copy"}
              </Small>
            </span>
            <p className="text-[16px] leading-6 tracking-[-0.005em] text-fg-2">{p.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function Partners({ status }: { status: Record<string, Status> }) {
  const list = people.filter((p) => status[p.name] === "Partner");
  return (
    <>
      <Title title="Partners" sub="People sharing NursesFlow with their community" />
      <div className="flex flex-col">
        <Head cols={[["Partner", "flex-1"], ["Community", "hidden md:block w-[200px]"], ["Link", "hidden sm:block w-[170px]"], ["Clicks", "w-[70px]"]]} />
        {list.map((p) => (
          <div key={p.name} className="flex items-center gap-4 border-b border-line-subtle px-1 py-3">
            <span className="flex flex-1 flex-col">
              <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{p.name}</span>
              <span className="text-[12px] leading-4 text-fg-3">{p.role}</span>
            </span>
            <span className="hidden w-[200px] truncate text-[14px] leading-5 text-fg-2 md:block">{p.community}</span>
            <span className="hidden w-[170px] truncate sm:block text-[14px] leading-5 text-fg-3">nursesflow.ng/{p.name.split(" ")[0].toLowerCase()}</span>
            <span className="w-[70px] text-[16px] leading-[22px] font-semibold">{p.clicks}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function Brief() {
  const rows: [string, string][] = [
    ["Business", "NursesFlow sells revision kits for nursing exams: past questions by topic, flashcards and a study plan."],
    ["Main customer", "Final-year nursing students in Lagos, Abuja and Enugu, a month before clinical exams."],
    ["Offer for partners", "A free kit to review, plus 10% off for members and ₦1,500 for every sale through their link."],
    ["Tone", "Friendly and plain. No hype, no ‘DM for price’."],
  ];
  return (
    <>
      <Title title="Pitch brief" sub="Every pitch and post is drafted from this" />
      <div className="flex flex-col rounded-[14px] border border-line-subtle bg-surface-inner">
        {rows.map(([k, v], i) => (
          <div key={k} className={`flex flex-col gap-1.5 px-4 py-4 sm:flex-row sm:gap-6 ${i ? "border-t border-line-subtle" : ""}`}>
            <span className="w-[160px] shrink-0">
              <Label>{k}</Label>
            </span>
            <p className="text-[16px] leading-6 tracking-[-0.005em] text-fg-2">{v}</p>
          </div>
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

const nav: { group: string; items: [View, string][] }[] = [
  {
    group: "FIND",
    items: [
      ["home", "Home"],
      ["personas", "Personas"],
      ["communities", "Communities"],
      ["gatekeepers", "Gatekeepers"],
    ],
  },
  {
    group: "REACH",
    items: [
      ["outreach", "Outreach"],
      ["posts", "Posts"],
      ["partners", "Partners"],
      ["brief", "Pitch brief"],
    ],
  },
];

export function HeroApp() {
  const [view, setView] = useState<View>("communities");
  const [selected, setSelected] = useState(communities[0].name);
  const [status, setStatus] = useState<Record<string, Status>>(startStatus);
  const move = (name: string, s: Status) => setStatus((st) => ({ ...st, [name]: s }));
  const pitch = (name: string) => move(name, "Contacted");
  const waiting = Object.values(status).filter((s) => s === "Contacted" || s === "Replied").length;
  const community = communities.find((c) => c.name === selected) ?? communities[0];

  return (
    <div
      role="region"
      aria-label="Try the GetOutflow app with sample data"
      className="w-full rounded-[20px] border border-line-brand bg-[rgb(12_11_11/0.55)] p-1.5 backdrop-blur-md md:rounded-[28px] md:p-2.5"
    >
      <div className="flex flex-col overflow-hidden rounded-[15px] border border-line-subtle bg-surface lg:h-[660px] lg:flex-row lg:rounded-[19px]">
        {/* Sidebar */}
        <nav aria-label="App" className="flex shrink-0 flex-col gap-1 border-b border-line-subtle px-3 pt-3 pb-2 lg:w-[220px] lg:border-r lg:border-b-0 lg:px-4 lg:pt-5 lg:pb-0">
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
              <p className="hidden pt-3 pb-1 pl-2.5 lg:block text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3">{g.group}</p>
              {g.items.map(([id, label]) => {
                const on = view === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-current={on ? "page" : undefined}
                    onClick={() => setView(id)}
                    className={`flex shrink-0 items-center gap-2 rounded-[8px] px-2.5 py-2 text-left text-[14px] leading-5 whitespace-nowrap transition-colors lg:w-full ${
                      on ? "bg-btn-secondary text-fg" : "text-fg-2 hover:bg-[rgb(30_28_28/0.5)] hover:text-fg"
                    }`}
                  >
                    <span className="flex-1">{label}</span>
                    {id === "outreach" && waiting > 0 && (
                      <span className="rounded-full bg-brand px-2 py-[3px] text-[12px] leading-4 text-white">{waiting}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
          </div>
        </nav>

        {/* Main */}
        <div key={view} className="app-fade flex min-w-0 flex-1 flex-col gap-5 px-4 pt-5 pb-6 sm:px-7 lg:overflow-y-auto lg:pt-6">
          {view === "home" && <Home status={status} go={setView} />}
          {view === "personas" && <Personas go={setView} />}
          {view === "communities" && <Communities selected={selected} onSelect={setSelected} />}
          {view === "gatekeepers" && <Gatekeepers status={status} pitch={pitch} />}
          {view === "outreach" && <Outreach status={status} move={move} />}
          {view === "posts" && <Posts />}
          {view === "partners" && <Partners status={status} />}
          {view === "brief" && <Brief />}
        </div>

        {view === "communities" && <Drawer key={community.name} c={community} status={status} pitch={pitch} />}
      </div>
    </div>
  );
}
