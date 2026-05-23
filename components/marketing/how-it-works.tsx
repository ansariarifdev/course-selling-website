import { Container } from "@/components/layout/container";
import { Section, SectionHeader } from "@/components/layout/section";

const steps = [
  {
    step: "01",
    title: "Browse the catalog",
    description: "Explore courses by topic, price, and instructor. No account required to view listings.",
  },
  {
    step: "02",
    title: "Create your account",
    description: "Sign up in seconds to purchase courses and track everything from your dashboard.",
  },
  {
    step: "03",
    title: "Purchase & learn",
    description: "Complete simulated checkout, unlock lifetime access, and revisit materials anytime.",
  },
  {
    step: "04",
    title: "Teach as a creator",
    description: "Upgrade to creator, publish courses, edit content, and see enrollment counts.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-muted/30">
      <Container>
        <SectionHeader
          eyebrow="How it works"
          title="From discovery to delivery in four steps"
          align="left"
        />
        <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <li key={item.step} className="relative">
              <span className="text-4xl font-bold text-primary/20">{item.step}</span>
              <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
