import Eyebrow from "../Eyebrow/Eyebrow.jsx";

const defaultSteps = [
  {
    title: "Pick your pace",
    description: "Start with the feeling you want, not a list of landmarks.",
  },
  {
    title: "Pack one good thing",
    description: "A peach, a paperback, a tiny flask—something worth pausing for.",
  },
  {
    title: "Leave room in the plan",
    description: "Every route has shape, but none of them need to become a schedule.",
  },
];

export default function Ritual({
  eyebrow = "The wayfinder ritual",
  heading = "Less planning.",
  emphasis = "More noticing.",
  steps = defaultSteps,
}) {
  return (
    <section className="ritual" id="ritual">
      <div className="ritual-heading">
        <Eyebrow label={eyebrow} tone="light" />
        <h2>{heading}<br /><em>{emphasis}</em></h2>
      </div>
      <ol className="ritual-steps">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{step.title}</h3><p>{step.description}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
