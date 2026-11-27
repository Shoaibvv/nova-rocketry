// 404 PAGE
// this show when someone go to a page that dont exist (like /pizza)

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap">
        <div className="page-top">
        <h1>This page drifted off course.</h1>
        <p className="page-lead" style={{ marginBottom: 24 }}>
          The page you were looking for doesn&apos;t exist or has moved.
        </p>
        <Link className="btn btn-main" href="/">
          Back to home
        </Link>
        </div>
      </section>
  );
}
