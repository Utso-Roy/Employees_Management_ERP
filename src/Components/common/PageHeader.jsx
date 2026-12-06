// src/Components/common/PageHeader.jsx
import SEO from "./SEO";

export default function PageHeader({ title, description, children }) {
  return (
    <header className="page-heading">
      <SEO title={title} description={description} />
      <div><h1>{title}</h1><p>{description}</p></div>
      {children && <div className="page-actions">{children}</div>}
    </header>
  );
}
