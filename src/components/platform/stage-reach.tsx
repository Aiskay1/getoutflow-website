import { ReachBoard, ReachEvents, ReachPitch } from "./activities";
import { Chip, DetailTitle, Stage, Window } from "./shell";

/* Stage / Reach gatekeepers — Figma 32:904 */
type Card = { name: string; role: string; clicks?: string };
const columns: { label: string; dot: string; cards: Card[] }[] = [
  { label: "To contact", dot: "bg-line-strong", cards: [{ name: "Ngozi E.", role: "Telegram admin" }, { name: "Bayo K.", role: "Creator" }] },
  { label: "Contacted", dot: "bg-fg-3", cards: [{ name: "Tolu A.", role: "Group admin" }, { name: "Ife M.", role: "Moderator" }] },
  { label: "Replied", dot: "bg-working", cards: [{ name: "Amaka N.", role: "Class rep" }] },
  { label: "Partner", dot: "bg-done", cards: [{ name: "Femi B.", role: "Channel owner", clicks: "42 clicks" }] },
];

const events = [
  ["Pitch copied", "10:20"],
  ["Sent from your WhatsApp", "10:22"],
  ["Marked as sent", "10:24"],
];

export function StageReach() {
  return (
    <Stage
      id="stage-reach"
      lead="Pitch the people who run them."
      rest="AI drafts every pitch for that community. You send it from your own account and mark it as sent."
      window={
        <Window title="Outreach" chip={<Chip>4 stages</Chip>} minWidth={760}>
          <ReachBoard columns={columns} />
        </Window>
      }
      details={[
        <>
          <DetailTitle lead="Drafts that sound like you." rest="Each pitch is written for that community and its admin. Tweak it, then copy." />
          <ReachPitch text="Hi Tolu, I run NursesFlow, a past-questions app for nursing students. Would your members like a free week before exams?" />
        </>,
        <>
          <DetailTitle lead="You stay in control." rest="GetOutflow never sends or posts for you. You send from your own account." />
          <ReachEvents events={events} />
        </>,
      ]}
    />
  );
}
