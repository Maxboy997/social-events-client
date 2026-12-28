"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Nothing is stored yet. This only confirms the form works.
    setDone(true);
    setEmail("");
  }

  if (done) {
    return <p className="font-medium">Thanks, you are on the list.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="join w-full max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="input join-item w-full text-base-content"
      />
      <button type="submit" className="btn btn-primary join-item">
        Subscribe
      </button>
    </form>
  );
}