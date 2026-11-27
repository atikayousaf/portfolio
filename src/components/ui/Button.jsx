import { Link } from 'react-router-dom';
import Icon from './Icon';
import Magnetic from './Magnetic';
import styles from './Button.module.css';

/** Renders a router link (`to`), an external link (`href`) or a <button>. */
export default function Button({ to, href, variant = 'primary', icon = 'arrow', children, ...rest }) {
  const className = `${styles.button} ${styles[variant]}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className={styles.icon}>
          <Icon name={icon} size={16} />
        </span>
      )}
    </>
  );

  let element;

  if (to) {
    element = (
      <Link to={to} className={className} {...rest}>
        {content}
      </Link>
    );
  } else if (href) {
    const external = href.startsWith('http');
    element = (
      <a
        href={href}
        className={className}
        {...(external && { target: '_blank', rel: 'noreferrer' })}
        {...rest}
      >
        {content}
      </a>
    );
  } else {
    element = (
      <button type="button" className={className} {...rest}>
        {content}
      </button>
    );
  }

  return <Magnetic>{element}</Magnetic>;
}
