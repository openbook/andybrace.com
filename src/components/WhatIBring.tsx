import Link from './Link';
import Section from './Section';

export default function WhatIBring() {
  return (
    <Section id="what-i-bring" heading="What I bring" half="left">
      <ul>
        <li>
          <strong>Discovery: working out what to build.</strong> Questioning the brief, helping you
          understand who it's for and what they need, and finding the riskiest assumptions early,
          both technical and user.
        </li>
        <li>
          <strong>The right architecture and tools.</strong> Choosing technology that fits the job
          and your budget. Sometimes that's a full AWS stack, sometimes it's a free static site.
        </li>
        <li>
          <strong>Structured, prioritised delivery.</strong> Spotting what matters most, estimating
          honestly, and getting it built for when you need it.
        </li>
        <li>
          <strong>Learning as we build.</strong> Quick research, fast prototypes that can be tested
          with real users, and agile ways of working. Feeding what we learn back in, so each release
          makes the picture clearer for the business.
        </li>
        <li>
          <strong>Built for everyone.</strong> Performance, accessibility (WCAG 2.2) and testing,
          functional and non-functional. I'm currently taking Sara Soueidan's{' '}
          <Link href="https://practical-accessibility.today/">Practical Accessibility</Link> course.
        </li>
        <li>
          <strong>Working across the team.</strong> Explaining technical decisions in plain terms,
          and bringing your developers along with me.
        </li>
        <li>
          <strong>Faster with AI, checked by me.</strong> I use AI across all of this, from research
          and prototypes to building and testing, and I check everything it produces.
        </li>
      </ul>
    </Section>
  );
}
