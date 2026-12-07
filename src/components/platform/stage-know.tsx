import { KnowPersonas, KnowRename, KnowSources } from "./activities";
import { Chip, DetailTitle, Stage, Window } from "./shell";

/* Stage / Know your customers — Figma 32:686 */
const personas = [
  {
    tag: "Primary",
    name: "Final-year nursing students",
    body: "Preparing for licensing exams and hunting for past questions and study groups.",
    tags: ["Ages 21–25", "Lagos · Ibadan", "Exam prep"],
  },
  {
    tag: "Secondary",
    name: "Newly qualified nurses",
    body: "Job hunting at home and abroad, comparing hospitals and relocation routes.",
    tags: ["Ages 23–30", "Abuja", "Jobs"],
  },
  {
    tag: "Secondary",
    name: "Nursing school lecturers",
    body: "Recommend tools to whole classes and run student WhatsApp groups.",
    tags: ["Lecturers", "Class groups"],
  },
];

export function StageKnow() {
  return (
    <Stage
      id="stage-know"
      lead="Know who buys first."
      rest="Share your website and answer a two-minute AI chat. GetOutflow turns it into customer personas you can edit."
      window={
        <Window title="Personas" chip={<Chip>NursesFlow</Chip>} minWidth={760}>
          <KnowPersonas personas={personas} />
        </Window>
      }
      details={[
        <>
          <DetailTitle
            lead="Built from your website."
            rest="We read your pages, app listing and Instagram bio, then ask only what is missing."
          />
          <KnowSources sources={["nursesflow.ng", "Play Store listing", "@nursesflow on Instagram"]} />
        </>,
        <>
          <DetailTitle lead="Fix what the AI got wrong." rest="Edit, merge or delete any persona before the search starts." />
          <KnowRename />
        </>,
      ]}
    />
  );
}
