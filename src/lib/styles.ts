import * as stylex from '@stylexjs/stylex';

const styles = stylex.create({
  page: {
    maxWidth: '51rem',
    marginInline: 'auto',
    paddingInline: '1.5rem',
    paddingBlock: '4rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  },
  home: { minHeight: '100vh', justifyContent: 'center' },
  row: { display: 'flex', gap: '0.5rem' },
  wrap: { flexWrap: 'wrap' },
  badge: {
    backgroundColor: '#f5f5f5',
    borderRadius: '2rem',
    padding: '0.25rem 0.75rem',
    fontSize: '0.875rem',
    color: '#525252'
  },
  heading: { fontSize: '2.25rem', lineHeight: 1.1, letterSpacing: '-0.035em', marginBottom: '1rem' },
  hero: { fontSize: 'clamp(2.25rem, 7vw, 3.75rem)' },
  intro: { maxWidth: '42rem', fontSize: '1.125rem', lineHeight: 1.75, color: '#525252' },
  muted: { color: '#525252' },
  small: { fontSize: '0.875rem', color: '#525252', overflowWrap: 'anywhere' },
  box: { border: '1px solid #dedede', borderRadius: '0.625rem' },
  control: { padding: '0.625rem 1rem', fontWeight: 500, textDecoration: 'none' },
  primary: {
    backgroundColor: { default: '#202020', ':hover': '#383838' },
    color: 'white',
    borderStyle: 'none',
    cursor: { default: 'pointer', ':disabled': 'default' },
    opacity: { default: 1, ':disabled': 0.5 }
  },
  field: { minWidth: 0, flexGrow: 1, padding: '0.5rem 0.75rem' },
  list: { padding: 0, listStyleType: 'none' },
  item: { padding: '0.75rem 1rem', overflowWrap: 'anywhere' },
  empty: { padding: '2rem', textAlign: 'center', borderStyle: 'dashed' }
});

export const ui = {
  home: stylex.attrs(styles.page, styles.home),
  page: stylex.attrs(styles.page),
  row: stylex.attrs(styles.row),
  wrap: stylex.attrs(styles.row, styles.wrap),
  badge: stylex.attrs(styles.badge),
  heading: stylex.attrs(styles.heading),
  hero: stylex.attrs(styles.heading, styles.hero),
  intro: stylex.attrs(styles.intro),
  muted: stylex.attrs(styles.muted),
  small: stylex.attrs(styles.small),
  link: stylex.attrs(styles.box, styles.control),
  primary: stylex.attrs(styles.box, styles.control, styles.primary),
  field: stylex.attrs(styles.box, styles.field),
  list: stylex.attrs(styles.box, styles.list),
  item: stylex.attrs(styles.item),
  empty: stylex.attrs(styles.box, styles.muted, styles.empty)
};
