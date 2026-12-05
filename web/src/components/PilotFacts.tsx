type Fact = {
  label: string;
  value: string;
};

type Props = {
  facts: Fact[];
  className?: string;
};

export function PilotFacts({ facts, className = "" }: Props) {
  return (
    <dl className={`pilot-facts ${className}`.trim()}>
      {facts.map((fact) => (
        <div key={fact.label} className="pilot-fact">
          <dt>{fact.label}</dt>
          <dd className="serif">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
