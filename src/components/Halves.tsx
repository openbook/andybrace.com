import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';
import { media, space } from '../styles/tokens.stylex';

type Props = {
  children: ReactNode;
};

// On wide screens, splits the page into two equal columns. Each Section inside says which half
// it sits in. On narrower screens the sections stack in source order.
export default function Halves({ children }: Props) {
  return <div {...stylex.props(styles.halves)}>{children}</div>;
}

const styles = stylex.create({
  halves: {
    display: { default: 'block', [media.wide]: 'grid' },
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    columnGap: space.halvesGap,
    alignItems: 'start',
    paddingInline: { default: 0, [media.wide]: space.gutter },
  },
});
