import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';
import Link from './Link';
import Section from './Section';
import { media } from '../styles/tokens.stylex';

export default function Experience() {
  return (
    <Section id="experience" heading="Experience" half="right">
      <p>
        Much of my work has been for charities, research, climate and energy, and that's what
        interests me most.
      </p>
      <p>
        <Who>
          <Link href="https://panda.associates/">Panda</Link>.
        </Who>{' '}
        My most recent contract: front-end engineering on a{' '}
        <Link href="https://panda.associates/work/green-tech-venture">
          software toolkit for heat pump installers
        </Link>
        . Building, prototyping, mentoring and using AI coding tools in production.
      </p>
      <p>
        <Who>UCL.</Who> User research, product and engineering with researchers, taking climate and
        energy tools from first idea to live:{' '}
        <Link href="https://environment.data.gov.uk/over-heating/">Overheating in buildings</Link>,{' '}
        <Link href="https://shouldibake.com/">Should I Bake?</Link> and{' '}
        <Link href="https://www.shouldwesolar.com/">ShouldWeSolar?</Link>.
      </p>
      <p>
        <Who>
          <Link href="https://www.cxpartners.co.uk/">CX Partners</Link>.
        </Who>{' '}
        Technical consultant in a research and design consultancy: advising on and choosing
        technology, estimating work, testing risky assumptions early. Work ranged from solution
        architecture reviews to development and infrastructure. Projects included{' '}
        <Link href="https://www.talktofrank.com/">Talk to FRANK</Link> (performance, accessibility
        and its live GDS assessment), <Link href="https://www.theipsa.org.uk/">IPSA</Link> and an{' '}
        <Link href="https://www.cxpartners.co.uk/work/public-services/nhs/">
          NHS smart speaker prototype
        </Link>
        .
      </p>
      <p>
        <Who>
          <Link href="https://www.homemadedigital.com/">HomeMade Digital</Link>.
        </Who>{' '}
        Senior developer at an agency that specialises in working with charities, including UNICEF
        and DEC. Embedded at Cancer Research UK for five years, including as team lead.
      </p>
    </Section>
  );
}

// Who the work was for. It leads the paragraph, and takes its own line when the section is a column.
function Who({ children }: { children: ReactNode }) {
  return <strong {...stylex.props(styles.who)}>{children}</strong>;
}

const styles = stylex.create({
  who: {
    display: { default: 'inline', [media.wide]: 'block' },
  },
});
