import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [prepared, setPrepared] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = Array.from(data.entries()).map(([key, value]) => `${key}: ${value}`).join("\n");
    const link = document.createElement("a");
    link.href = `mailto:info@dotline.com?subject=${encodeURIComponent("Project quote request")}&body=${encodeURIComponent(body)}`;
    link.click();
    setPrepared(true);
  }
  return <form className="quote-form" onSubmit={submit}>
    <label>Name <input name="Name" required autoComplete="name" /></label>
    <label>Email <input name="Email" type="email" required autoComplete="email" /></label>
    <label>Phone <input name="Phone" type="tel" autoComplete="tel" /></label>
    <label>Project details <textarea name="Project details" required rows={5} /></label>
    <button className="btn-gold" type="submit">Open email draft</button>
    {prepared && <p role="status">Your email application should open with the draft. Send it there to complete your request.</p>}
  </form>;
}
