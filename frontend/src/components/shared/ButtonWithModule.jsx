import styles from './Button.module.css';
export default function ButtonWithModule({ variant = 'primary', children, ...props }) {
  return <button className={`${styles.button} ${styles[variant]}`} {...props}>{children}</button>;
}
