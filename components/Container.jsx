export default function Container({ children, className = "" }) {
  return <div className={`mx-auto max-w-container px-6 ${className}`}>{children}</div>;
}
