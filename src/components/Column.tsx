import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';
import { colors, fonts, media, space, text } from '../styles/tokens.stylex';

type Props = {
  as?: 'div' | 'header' | 'section' | 'footer';
  id?: string;
  labelledBy?: string;
  // Inside Halves: which half of the page the column sits in on wide screens.
  half?: 'left' | 'right';
  xstyle?: stylex.StyleXStyles;
  children: ReactNode;
};

// The page's column: type, colour, side padding and reading width.
export default function Column({ as: Tag = 'div', id, labelledBy, half, xstyle, children }: Props) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      {...stylex.props(
        styles.column,
        half ? styles.half : styles.full,
        half === 'right' && styles.right,
        xstyle,
      )}
    >
      {children}
    </Tag>
  );
}

const styles = stylex.create({
  column: {
    fontFamily: fonts.sans,
    fontSize: text.body,
    color: colors.text,
  },
  full: {
    paddingInline: space.gutter,
    maxWidth: `calc(${space.measure} + 2 * ${space.gutter})`,
  },
  // The same on narrow screens. On wide ones Halves supplies the side padding. The text fills its
  // half up to the reading width, and beyond that takes 90% of it.
  half: {
    paddingInline: { default: space.gutter, [media.wide]: 0 },
    maxWidth: {
      default: `calc(${space.measure} + 2 * ${space.gutter})`,
      [media.wide]: `max(${space.measure}, 90%)`,
    },
    gridColumn: { default: null, [media.wide]: '1' },
  },
  right: {
    gridColumn: { default: null, [media.wide]: '2' },
  },
});
