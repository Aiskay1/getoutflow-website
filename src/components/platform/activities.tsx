"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { Caret, Cursor, clamp, ease, typed, useClock, within } from "./anim";
import { Chip, MiniButton } from "./shell";

/* Looping "someone is using it" scenes for every Platform mock. Each runs on its own clock
   while on screen; with reduced motion each holds one finished frame. Copy is unchanged —
   only states (Reading → Read, Copy → Copied) are added. */

const pressed = "scale-95 brightness-125";
const doneBtn = "!bg-[rgb(0_200_117/0.14)] !text-done";

function Appear({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      className={className}
      style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(6px)", transition: "opacity 400ms ease, transform 400ms ease" }}
    >
      {children}
    </div>
  );
}

function Spinner() {
  return <span className="size-4 shrink-0 animate-spin rounded-full border-[1.5px] border-line-strong border-t-fg-brand" />;
}

/* ================= Know ================= */

type Persona = { tag: string; name: string; body: string; tags: string[] };

/** Personas window: the AI fills three skeleton cards one by one. */
export function KnowPersonas({ personas }: { personas: Persona[] }) {
  const [ref, t] = useClock(9000, 8000);
  const shown = (i: number) => t >= 900 + i * 1000;
  return (
    <div ref={ref} className="flex flex-col gap-3 p-3 sm:p-5 md:flex-row">
      {personas.map((p, i) => (
        <div key={p.name} className="relative flex flex-1 flex-col gap-2.5 rounded-[10px] bg-raised p-4">
          <Appear on={shown(i)} className="flex flex-col gap-2.5">
            <span className="self-start">
              <Chip tone={i === 0 ? "brand" : "neutral"}>{p.tag}</Chip>
            </span>
            <p className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{p.name}</p>
            <p className="text-[14px] leading-5 text-fg-2">{p.body}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((tg) => (
                <Chip key={tg}>{tg}</Chip>
              ))}
            </div>
          </Appear>
          <div
            className="absolute inset-0 flex flex-col gap-3 p-4"
            style={{ opacity: shown(i) ? 0 : 1, transition: "opacity 300ms ease" }}
          >
            <span className="h-5 w-16 animate-pulse rounded-full bg-btn-secondary" />
            <span className="h-4 w-3/4 animate-pulse rounded bg-btn-secondary" />
            <span className="h-3 w-full animate-pulse rounded bg-btn-secondary/70" />
            <span className="h-3 w-5/6 animate-pulse rounded bg-btn-secondary/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Sources list: each source is read in turn. */
export function KnowSources({ sources }: { sources: string[] }) {
  const [ref, t] = useClock<HTMLUListElement>(7000, 6500);
  return (
    <ul ref={ref} aria-hidden className="flex flex-col gap-2">
      {sources.map((s, i) => {
        const start = 300 + i * 1100;
        const read = t >= start + 1000;
        const reading = t >= start && !read;
        return (
          <li key={s} className="flex items-center gap-2.5 rounded-[8px] bg-raised px-3 py-2.5">
            {read ? <Check className="size-4 shrink-0 text-done" strokeWidth={2} /> : reading ? <Spinner /> : <span className="size-4 shrink-0 rounded-full border-[1.5px] border-line-strong" />}
            <span className={`flex-1 text-[14px] leading-5 transition-colors ${read || reading ? "text-fg" : "text-fg-3"}`}>{s}</span>
            <span className="text-[12px] leading-4 text-fg-3">{read ? "Read" : reading ? "Reading…" : "Waiting"}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Persona name: click the field, select the old name, type the new one, click Save. */
export function KnowRename() {
  const [ref, t] = useClock(9500, 6500);
  const oldName = "Nursing students";
  const next = "Final-year nursing students";
  const text = t < 1400 ? oldName : typed(next, t, 1500, 22);
  const focused = within(t, 750, 3900);
  const selected = within(t, 1000, 1400);
  const saved = within(t, 3900, 6000);
  const target = within(t, 200, 3100) ? "field" : within(t, 3100, 5000) ? "save" : null;
  const press = within(t, 600, 760) || within(t, 3700, 3860);
  return (
    <div ref={ref} aria-hidden className="relative flex flex-col gap-3">
      <div
        data-cursor="field"
        className={`flex flex-col gap-1 rounded-[8px] border bg-raised px-3 py-2.5 transition-colors ${focused ? "border-fg-brand" : "border-line-strong"}`}
      >
        <span className="text-[12px] leading-4 text-fg-3">Persona name</span>
        <span className="flex h-6 items-center text-[16px] leading-6 tracking-[-0.005em]">
          <span className={selected ? "rounded-[3px] bg-[rgb(255_90_54/0.35)]" : ""}>{text}</span>
          {focused && !selected && <Caret />}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <MiniButton primary cursor="save" className={`${within(t, 3700, 3860) ? pressed : ""} ${saved ? doneBtn : ""}`}>
          {saved && <Check className="size-3.5" strokeWidth={2.5} />}
          {saved ? "Saved" : "Save"}
        </MiniButton>
        <MiniButton>Cancel</MiniButton>
      </div>
      <Cursor box={ref} target={target} press={press} />
    </div>
  );
}

/* ================= Find ================= */

const platforms = ["TikTok", "Instagram", "Facebook", "Telegram", "Reddit", "X"];
const head = "text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3 uppercase";

/** Communities window: a search sweeps the platforms, rows land and their fit counts up. */
export function FindTable({ rows }: { rows: string[][] }) {
  const [ref, t] = useClock(10000, 9000);
  const searching = t < 3600;
  const progress = clamp(t / 3600);
  return (
    <div ref={ref} className="relative">
      <div className="h-px bg-line-subtle">
        <div className="h-px bg-fg-brand" style={{ width: `${progress * 100}%`, opacity: searching ? 1 : 0, transition: "opacity 400ms ease" }} />
      </div>
      <div className="flex items-center border-b border-line-subtle px-4 py-2.5">
        <span className={`flex-1 md:w-[300px] md:flex-none ${head}`}>Community</span>
        <span className={`hidden w-[140px] md:block ${head}`}>Platform</span>
        <span className={`hidden w-[120px] md:block ${head}`}>Members</span>
        <span className={`hidden w-[140px] md:block ${head}`}>Activity</span>
        <span className={`w-[52px] md:w-auto md:flex-1 ${head}`}>Fit</span>
      </div>
      {rows.map(([n, p, m, a, f], i) => {
        const start = 500 + i * 650;
        const fit = Math.round(Number(f) * ease((t - start) / 900));
        return (
          <Appear key={n} on={t >= start} className={`flex items-center px-4 py-3 ${i < rows.length - 1 ? "border-b border-line-subtle" : ""}`}>
            <span className="flex flex-1 flex-col md:w-[300px] md:flex-none">
              <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{n}</span>
              <span className="text-[12px] leading-4 text-fg-3 md:hidden">
                {p} · {m}
              </span>
            </span>
            <span className="hidden w-[140px] text-[14px] leading-5 text-fg-2 md:block">{p}</span>
            <span className="hidden w-[120px] text-[14px] leading-5 text-fg-2 md:block">{m}</span>
            <span className="hidden w-[140px] md:block">
              <Chip>{a}</Chip>
            </span>
            <span className="w-[52px] md:w-auto md:flex-1">
              <span className="inline-block min-w-[36px] rounded-[8px] bg-brand-tint px-2 py-[3px] text-center text-[16px] leading-[22px] font-semibold text-fg-brand tabular-nums">
                {fit}
              </span>
            </span>
          </Appear>
        );
      })}
        <div className="flex h-10 items-center gap-2 border-t border-line-subtle px-4 text-[12px] leading-4 whitespace-nowrap text-fg-3">
          {searching ? (
            <>
              <Spinner />
              Searching {platforms[Math.floor(t / 600) % platforms.length]}
            </>
          ) : (
            <>
              <Check className="size-3.5 text-done" strokeWidth={2.5} />
              {rows.length} ranked
            </>
          )}
        </div>
    </div>
  );
}

/** Score bars grow and their numbers count up. */
export function FindBars({ bars }: { bars: [string, string, string][] }) {
  const [ref, t] = useClock(8000, 7000);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-3.5">
      {bars.map(([label, width, value], i) => {
        const k = ease((t - 400 - i * 350) / 1400);
        return (
          <div key={label} className="flex items-center gap-3">
            <span className="w-[120px] text-[14px] leading-5 text-fg-2">{label}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-[3px] bg-btn-secondary">
              <span className="block h-full rounded-[3px] bg-brand" style={{ width: `${parseFloat(width) * k}%` }} />
            </span>
            <span className="w-7 text-right text-[16px] leading-[22px] font-semibold tracking-[-0.005em] tabular-nums">
              {Math.round(Number(value) * k)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** People who run it: each one is found in turn. */
export function FindPeople({ people }: { people: string[][] }) {
  const [ref, t] = useClock<HTMLUListElement>(8000, 7000);
  return (
    <ul ref={ref} aria-hidden className="flex flex-col gap-2">
      {people.map(([i, n, c, r], idx) => {
        const start = 600 + idx * 1300;
        const found = t >= start + 900;
        return (
          <li key={n} className="flex items-center gap-3 rounded-[8px] bg-raised px-3 py-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-btn-secondary text-[12px] leading-4">
              {found ? i : t >= start ? <Spinner /> : ""}
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              {found ? (
                <>
                  <span className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{n}</span>
                  <span className="text-[12px] leading-4 text-fg-3">{c}</span>
                </>
              ) : (
                <>
                  <span className="my-[3px] h-4 w-24 animate-pulse rounded bg-btn-secondary" />
                  <span className="h-3 w-36 animate-pulse rounded bg-btn-secondary/70" />
                </>
              )}
            </span>
            <span style={{ opacity: found ? 1 : 0, transition: "opacity 300ms ease" }}>
              <Chip>{r}</Chip>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/* ================= Reach ================= */

type Card = { name: string; role: string; clicks?: string };

/** Outreach board: the cursor moves two people one stage along. */
export function ReachBoard({ columns }: { columns: { label: string; dot: string; cards: Card[] }[] }) {
  const [ref, t] = useClock(10000, 0);
  const m1 = t >= 1800;
  const m2 = t >= 4700;
  const byName = Object.fromEntries(columns.flatMap((c) => c.cards).map((c) => [c.name, c]));
  const [toContact, contacted, replied, partner] = columns.map((c) => c.cards.map((x) => x.name));
  const lists = [
    m1 ? toContact.filter((n) => n !== "Ngozi E.") : toContact,
    [...(m1 ? ["Ngozi E."] : []), ...(m2 ? contacted.filter((n) => n !== "Tolu A.") : contacted)],
    [...(m2 ? ["Tolu A."] : []), ...replied],
    partner,
  ];
  const target = within(t, 300, 1800) ? "Ngozi E." : within(t, 2600, 4700) ? "Tolu A." : null;
  const press = within(t, 1500, 1660) || within(t, 4400, 4560);
  const fresh = (n: string) => (n === "Ngozi E." && within(t, 1800, 3000)) || (n === "Tolu A." && within(t, 4700, 6000));
  return (
    <div ref={ref} className="relative grid grid-cols-2 items-start gap-3 p-3 md:flex md:min-h-[276px] md:p-4">
      {columns.map((col, ci) => (
        <div key={col.label} className={`flex min-w-0 flex-1 flex-col gap-2 ${ci < 2 ? "max-md:min-h-[230px]" : "max-md:min-h-[150px]"}`}>
          <p className="flex items-center gap-1.5 p-1">
            <span className={`size-1.5 rounded-full ${col.dot}`} />
            <span className="text-[14px] leading-5 text-fg-2">{col.label}</span>
            <span className="text-[12px] leading-4 text-fg-3 tabular-nums">{lists[ci].length}</span>
          </p>
          {lists[ci].map((name) => {
            const c = byName[name];
            return (
              <div
                key={name}
                data-cursor={name}
                className={`app-fade flex flex-col rounded-[8px] p-3 transition-colors duration-500 ${c.clicks ? "gap-2" : "gap-0.5"} ${
                  fresh(name) ? "bg-[rgb(255_90_54/0.12)] ring-1 ring-[rgb(255_90_54/0.35)]" : "bg-raised"
                }`}
              >
                <p className="text-[16px] leading-[22px] font-semibold tracking-[-0.005em]">{c.name}</p>
                <p className="text-[12px] leading-4 text-fg-3">{c.role}</p>
                {c.clicks && (
                  <span className="self-start">
                    <Chip tone="brand">{c.clicks}</Chip>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <Cursor box={ref} target={target} press={press} />
    </div>
  );
}

/** Pitch: the draft writes itself, then Copy and Mark as sent are clicked. */
export function ReachPitch({ text }: { text: string }) {
  const [ref, t] = useClock(10000, 9500);
  const shown = typed(text, t, 300, 48);
  const writing = shown.length < text.length;
  const copied = within(t, 4000, 6200);
  const sent = t >= 5900;
  const target = within(t, 3000, 4500) ? "copy" : within(t, 4500, 7000) ? "sent" : null;
  const press = within(t, 3800, 3960) || within(t, 5700, 5860);
  return (
    <div ref={ref} aria-hidden className="relative flex flex-col gap-3">
      <p className="min-h-[108px] rounded-[10px] md:min-h-[88px] bg-raised p-3.5 text-[14px] leading-5 text-fg-2">
        {shown}
        {writing && <Caret />}
      </p>
      <div className="flex gap-2">
        <MiniButton primary cursor="copy" className={`${within(t, 3800, 3960) ? pressed : ""} ${copied ? doneBtn : ""}`}>
          {copied && <Check className="size-3.5" strokeWidth={2.5} />}
          {copied ? "Copied" : "Copy"}
        </MiniButton>
        <MiniButton cursor="sent" className={`${within(t, 5700, 5860) ? pressed : ""} ${sent ? doneBtn : ""}`}>
          {sent && <Check className="size-3.5" strokeWidth={2.5} />}
          Mark as sent
        </MiniButton>
      </div>
      <Cursor box={ref} target={target} press={press} />
    </div>
  );
}

/** Activity log: each step lands as it happens. */
export function ReachEvents({ events }: { events: string[][] }) {
  const [ref, t] = useClock<HTMLOListElement>(10000, 9000);
  return (
    <ol ref={ref} aria-hidden className="flex flex-col gap-2.5">
      {events.map(([e, time], i) => {
        const on = t >= 1200 + i * 2200;
        return (
          <li key={e} className="flex items-center gap-2.5">
            <span className={`size-2 rounded-full transition-colors duration-300 ${on ? "bg-done" : "bg-btn-secondary"}`} />
            <span className={`flex-1 text-[14px] leading-5 transition-colors duration-300 ${on ? "text-fg" : "text-fg-disabled"}`}>{e}</span>
            <span className="text-[12px] leading-4 text-fg-3" style={{ opacity: on ? 1 : 0, transition: "opacity 300ms ease" }}>
              {time}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/* ================= Grow ================= */

const num = "text-[16px] leading-[22px] font-semibold tracking-[-0.005em] tabular-nums";
/* When each row's clicks (and sign-ups) tick up during one loop. */
const clickTimes = [[1200, 4300, 7600, 10400], [2600, 6800], [5200, 9600]];
const signupTimes = [[6000], [], [10800]];

function Ticker({ base, times, t }: { base: string; times: number[]; t: number }) {
  const n = Number(base) + times.filter((x) => t >= x).length;
  const flash = times.some((x) => within(t, x, x + 700));
  return <span className={`transition-colors duration-500 ${flash ? "text-fg-brand" : ""}`}>{n}</span>;
}

/** Partners table: clicks and sign-ups keep arriving. */
export function GrowTable({ rows }: { rows: string[][] }) {
  const [ref, t] = useClock(12000, 0);
  const headCls = "text-[12px] leading-[18px] font-medium tracking-[0.08em] text-fg-3 uppercase";
  return (
    <div ref={ref}>
      <div className="flex items-center border-b border-line-subtle px-4 py-2.5">
        <span className={`flex-1 md:w-[200px] md:flex-none ${headCls}`}>Partner</span>
        <span className={`hidden w-[220px] md:block ${headCls}`}>Community</span>
        <span className={`hidden w-[230px] md:block ${headCls}`}>Tracked link</span>
        <span className={`w-[64px] md:w-[90px] ${headCls}`}>Clicks</span>
        <span className={`w-[72px] md:w-auto md:flex-1 ${headCls}`}>Sign-ups</span>
      </div>
      {rows.map(([i, n, c, link, clicks, signups], idx) => (
        <div key={n} className={`flex items-center px-4 py-3 ${idx < rows.length - 1 ? "border-b border-line-subtle" : ""}`}>
          <span className="flex flex-1 items-center gap-2.5 md:w-[200px] md:flex-none">
            <span className="grid size-8 place-items-center rounded-full bg-btn-secondary text-[12px] leading-4">{i}</span>
            <span className={num}>{n}</span>
          </span>
          <span className="hidden w-[220px] text-[14px] leading-5 text-fg-2 md:block">{c}</span>
          <span className="hidden w-[230px] text-[14px] leading-5 text-fg-brand md:block">{link}</span>
          <span className={`w-[64px] md:w-[90px] ${num}`}>
            <Ticker base={clicks} times={clickTimes[idx]} t={t} />
          </span>
          <span className={`w-[72px] md:w-auto md:flex-1 ${num}`}>
            <Ticker base={signups} times={signupTimes[idx]} t={t} />
          </span>
        </div>
      ))}
      <div className="flex h-10 items-center gap-1.5 border-t border-line-subtle px-4 text-[12px] leading-4 text-fg-3">
        <span className="size-1.5 animate-pulse rounded-full bg-done" />
        Live
      </div>
    </div>
  );
}

/** Tracked link: Copy is clicked, then new clicks come in. */
export function GrowLink() {
  const [ref, t] = useClock(9000, 0);
  const copied = within(t, 1500, 3600);
  const clicks = 42 + [4200, 6400].filter((x) => t >= x).length;
  const signups = 9 + (t >= 7000 ? 1 : 0);
  const target = within(t, 300, 2600) ? "copy" : null;
  const press = within(t, 1300, 1460);
  return (
    <div ref={ref} aria-hidden className="relative flex flex-col gap-2.5">
      <div className="flex items-center gap-2.5 rounded-[8px] bg-raised py-2.5 pr-2 pl-3">
        <span className="flex-1 text-[14px] leading-5">getoutflow.app/r/femi</span>
        <MiniButton cursor="copy" className={`${press ? pressed : ""} ${copied ? doneBtn : ""}`}>
          {copied && <Check className="size-3.5" strokeWidth={2.5} />}
          {copied ? "Copied" : "Copy"}
        </MiniButton>
      </div>
      <p className="text-[12px] leading-4 text-fg-3 tabular-nums">
        {clicks} clicks · {signups} sign-ups this month
      </p>
      <Cursor box={ref} target={target} press={press} />
    </div>
  );
}

/** Ready-made post: it writes itself for the partner. */
export function GrowPost({ text }: { text: string }) {
  const [ref, t] = useClock(9000, 8500);
  const shown = typed(text, t, 500, 40);
  return (
    <div ref={ref} aria-hidden className="flex flex-col gap-2.5 rounded-[10px] bg-raised p-3.5">
      <div className="flex items-center">
        <span className="flex-1 text-[12px] leading-4 text-fg-3">For NaijaStudentHub</span>
        <Chip>Telegram</Chip>
      </div>
      <p className="min-h-[60px] text-[14px] md:min-h-[40px] leading-5 text-fg-2">
        {shown}
        {shown.length < text.length && <Caret />}
      </p>
    </div>
  );
}
