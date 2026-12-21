import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Privacy",
  "Data handling in the current Play Your Cards Right preview.",
  "/privacy/",
);
export default function Privacy() {
  return (
    <main id="main" className="container interior">
      <div className="page-intro">
        <p className="eyebrow">PRIVACY</p>
        <h1>
          Your reading.
          <br />
          <em>Your space.</em>
        </h1>
      </div>
      <div className="prose">
        <h2>What the application collects</h2>
        <p>
          This edition has no account registration, newsletter collection,
          advertising pixels, or application analytics. Search and comparison
          selections stay in your browser’s current page state and are not
          submitted to an application server.
        </p>
        <p>
          The comment form is a preview. Names, email addresses, and comment
          text entered there stay in the current page state. Previewing a
          comment does not send, publish, or save it.
        </p>
        <h2>Hosting and external links</h2>
        <p>
          The hosting provider may process requests and security logs under its
          own policies. A private preview may require the hosting platform’s
          authentication. External sources have their own privacy policies.
        </p>
        <h2>Before public launch</h2>
        <p>
          This notice will be updated with the operator’s contact information
          and the details of any analytics, affiliate, or subscription services
          introduced before those services are enabled.
        </p>
      </div>
    </main>
  );
}
