import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export function CtaBanner() {
  return (
    <Section className="pb-24 pt-8">
      <Container>
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Ready to start learning?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Join thousands of learners on CourseVault. Create a free account and
            explore courses today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href="/register"
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
            >
              Get started free
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink
              href="/courses"
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              View courses
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
