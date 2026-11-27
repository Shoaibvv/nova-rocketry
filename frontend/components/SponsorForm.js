"use client";
// ^ run in browser because the form need to react when you press Send

// SPONSOR FORM
// ------------------------------------------------------------
// when somebody press "Send message", we send the form to Django.
// Django save it in the database, and the team read it in Django admin
// (http://localhost:8000/admin -> Sponsor messages)
// ------------------------------------------------------------

import { useState } from "react";
import { DJANGO_URL } from "../lib/getData";
import siteInfo from "../data/siteInfo";

export default function SponsorForm() {
  // status can be: "idle" (nothing yet), "sending", "sent", "error"
  const [status, setStatus] = useState("idle");
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading (browser do that by default)
    setStatus("sending");

    const form = event.target;
    const formData = new FormData(form); // grab everything typed in the form

    try {
      const response = await fetch(`${DJANGO_URL}/api/sponsor-message/`, {
        method: "POST",
        body: formData,
      });
      const answer = await response.json();

      if (!response.ok) {
        // django said something is wrong (like email missing)
        setErrorText(answer.error || "Message not sent. Check the form and try again.");
        setStatus("error");
        return;
      }

      setStatus("sent");
      form.reset(); // clear the form
    } catch (error) {
      // we could not even reach django
      const instagram = siteInfo.socials.find((s) => s.label === "Instagram");
      setErrorText(
        `Message not sent. Our server didn't respond. Try again in a few minutes, or message us on Instagram at ${instagram.handle}.`
      );
      setStatus("error");
    }
  }

  return (
    <form className="sponsor-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="field">
        <label htmlFor="organization">Company or organization (optional)</label>
        <input id="organization" name="organization" type="text" autoComplete="organization" />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className="field">
        <label htmlFor="help_type">How would you like to help?</label>
        <select id="help_type" name="help_type" defaultValue="funding">
          <option value="funding">Funding</option>
          <option value="materials">Materials or parts</option>
          <option value="manufacturing">Machining or manufacturing</option>
          <option value="mentorship">Mentorship</option>
          <option value="other">Something else</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" required></textarea>
      </div>

      <button className="btn btn-main" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      {/* role="status" make screen readers read this out loud when it change */}
      <p className="form-status" role="status">
        {status === "sent" && "Message sent. Someone from the team will reply by email."}
        {status === "error" && errorText}
      </p>
    </form>
  );
}
