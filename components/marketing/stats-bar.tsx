import { Container } from "@/components/layout/container";

type Props = {
  courseCount: number;
  creatorCount: number;
  purchaseCount: number;
};

export function StatsBar({ courseCount, creatorCount, purchaseCount }: Props) {
  const stats = [
    { label: "Courses available", value: String(courseCount) },
    { label: "Expert creators", value: String(creatorCount) },
    { label: "Total enrollments", value: String(purchaseCount) },
    { label: "Lifetime access", value: "100%" },
  ];

  return (
    <section className="border-b border-border bg-muted/40">
      <Container className="py-10">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
