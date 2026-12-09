import Link from './Link';
import Section from './Section';

export default function WorkingWithAI() {
  return (
    <Section id="ai" heading="How I work with AI" half="left">
      <p>
        I've built with AI for about 18 months, including in production. More than 20 years of
        building software is what lets me guide it well and judge what it produces: I know what good
        code and good architecture look like, where AI is strong, and where it shouldn't be left
        unchecked. I run automated security and standards checks on what agents produce and, where
        appropriate, run the agents in containers with limits on what they can do. Using AI like
        this helps me deliver faster.
      </p>
      <p>
        I've completed Matt Pocock's{' '}
        <Link href="https://www.aihero.dev/workshops/ai-coding-crash-course">
          AI Coding Crash Course
        </Link>{' '}
        and his{' '}
        <Link href="https://www.aihero.dev/cohorts/software-factories-for-real-engineers-xdy1m">
          Software Factories for Real Engineers
        </Link>{' '}
        cohort.
      </p>
    </Section>
  );
}
