// src/Components/common/SEO.jsx
import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, privatePage = true, path = "/" }) {
  const pageTitle = title + " | HRM Dashboard";
  const canonical = new URL(path, import.meta.env.VITE_SITE_URL || window.location.origin).href;
  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {privatePage && <meta name="robots" content="noindex, nofollow" />}
      {!privatePage && <link rel="canonical" href={canonical} />}
      {!privatePage && <meta property="og:type" content="website" />}
      {!privatePage && <meta property="og:url" content={canonical} />}
      {!privatePage && <meta property="og:title" content={pageTitle} />}
      {!privatePage && <meta property="og:description" content={description} />}
    </Helmet>
  );
}
