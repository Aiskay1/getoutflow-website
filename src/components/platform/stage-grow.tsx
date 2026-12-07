import { GrowLink, GrowPost, GrowTable } from "./activities";
import { Chip, DetailTitle, Stage, Window } from "./shell";

/* Stage / Grow with partners — Figma 32:987 */
const rows = [
  ["FB", "Femi B.", "NaijaStudentHub", "getoutflow.app/r/femi", "42", "9"],
  ["AN", "Amaka N.", "UNILAG Nursing 300L", "getoutflow.app/r/amaka", "31", "6"],
  ["TA", "Tolu A.", "Lagos Mums Network", "getoutflow.app/r/tolu", "18", "3"],
];

export function StageGrow() {
  return (
    <Stage
      id="stage-grow"
      last
      lead="Turn admins into partners."
      rest="Give each partner a tracked link and see which communities bring you customers."
      window={
        <Window title="Partners" chip={<Chip>This month</Chip>} minWidth={760}>
          <GrowTable rows={rows} />
        </Window>
      }
      details={[
        <>
          <DetailTitle
            lead="Links that track themselves."
            rest="Every partner gets their own link, so you know which community sent each customer."
          />
          <GrowLink />
        </>,
        <>
          <DetailTitle lead="Posts ready to share." rest="Hand partners a ready-made post for their community." />
          <GrowPost text="Exams in six weeks? NursesFlow has past questions for every paper. Free for a week with the link below." />
        </>,
      ]}
    />
  );
}
