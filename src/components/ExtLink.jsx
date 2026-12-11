export default function ExtLink({ href, children, className = "" }) {
  return (
    <a className={`link ${className}`} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true" className="link-arrow">
        ↗
      </span>
      <span className="visually-hidden"> (opens in new tab)</span>
    </a>
  );
}
