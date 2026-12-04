import { cx } from '@/utils/index.js';

/** Centres content and applies the site's max width and gutters. */
export default function Container(props) {
  const { as: Tag = 'div', className, children, ...rest } = props;
  return (
    <Tag className={cx('container', className)} {...rest}>
      {children}
    </Tag>
  );
}
