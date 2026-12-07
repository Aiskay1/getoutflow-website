import { FindBars, FindPeople, FindTable } from "./activities";
import { Chip, DetailTitle, Stage, Window } from "./shell";

/* Stage / Find communities — Figma 32:772 */
const rows = [
  ["#nursingstudent", "TikTok", "210k", "Very active", "94"],
  ["@nursesofnigeria", "Instagram", "96k", "Very active", "91"],
  ["Lagos Mums Network", "Facebook", "48k", "Active", "88"],
  ["NaijaStudentHub", "Telegram", "19k", "Growing", "83"],
  ["r/Nigeria", "Reddit", "512k", "Active", "79"],
];

const bars: [string, string, string][] = [
  ["Persona match", "100%", "94"],
  ["Activity", "90%", "82"],
  ["Reach", "77%", "70"],
];

const people = [
  ["TA", "Tolu A.", "Lagos Mums Network", "Admin"],
  ["CO", "Chidi O.", "#nursingstudent", "Creator"],
];

export function StageFind() {
  return (
    <Stage
      id="stage-find"
      lead="See where they gather."
      rest="We search TikTok, Instagram, Facebook, Telegram, Reddit and X, then rank every community by fit."
      window={
        <Window title="Communities" chip={<Chip>Fit 80+</Chip>} minWidth={760}>
          <FindTable rows={rows} />
        </Window>
      }
      details={[
        <>
          <DetailTitle lead="Ranked by fit." rest="Each community is scored on how closely its members match your personas." />
          <FindBars bars={bars} />
        </>,
        <>
          <DetailTitle lead="Know who runs it." rest="See the admins, moderators and creators each community listens to." />
          <FindPeople people={people} />
        </>,
      ]}
    />
  );
}
