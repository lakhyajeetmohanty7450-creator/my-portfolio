import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { playSfx } from "../utils/sfx";

const TOPICS = ["Full-Stack Build", "AI / ML Project", "Internship / Role", "Collaboration"];

export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    playSfx("click");
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    playSfx("click");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please complete all fields before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please provide a valid email address.");
      return;
    }
    setStatus("Thank you! Your inquiry is ready. (Static demo form — connect Formspree or EmailJS to receive live submissions.)");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="contact-sec" id="contact" data-theme-change="theme-1" aria-labelledby="contact-heading">
      <div className="container pad-120">
        <div className="main-grid-8 contact-sec-grid">
          <div className="contact-left">
            <h2 id="contact-heading" className="h2-tag">
              ( Contact )
            </h2>
            <p className="contact-intro">
              Have an upcoming project, internship opportunity, or AI/ML idea? Share the details below.
            </p>

            <div className="contact-meta-links">
              <div className="contact-meta-row">
                <span>Email (Placeholder)</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  style={{ background: "none", border: "none", padding: 0, textDecoration: "underline" }}
                >
                  {copied ? "Copied!" : PORTFOLIO_DATA.contact.email}
                </button>
              </div>
              <div className="contact-meta-row">
                <span>GitHub (Placeholder)</span>
                <a href={PORTFOLIO_DATA.contact.github} target="_blank" rel="noopener noreferrer">
                  @placeholder-lakhyajeet &nearr;
                </a>
              </div>
              <div className="contact-meta-row">
                <span>LinkedIn (Placeholder)</span>
                <a href={PORTFOLIO_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer">
                  in/placeholder-lakhyajeet &nearr;
                </a>
              </div>
              <div className="contact-meta-row">
                <span>X / Twitter (Placeholder)</span>
                <a href={PORTFOLIO_DATA.contact.twitter} target="_blank" rel="noopener noreferrer">
                  @placeholder-lakhyajeet &nearr;
                </a>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <p className="h2-tag" style={{ marginBottom: "0.85rem", opacity: 0.65 }}>
              How can I help?
            </p>
            <div className="contact-topic-pills" role="group" aria-label="Inquiry topic">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className={`topic-pill ${selectedTopic === topic ? "active" : ""}`}
                  onClick={() => {
                    playSfx("click");
                    setSelectedTopic(topic);
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>

            <form className="ref-form" onSubmit={handleSubmit} noValidate>
              <div className="ref-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="ref-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="ref-field">
                <label htmlFor="contact-message">Project or Role Overview</label>
                <textarea
                  id="contact-message"
                  rows={3}
                  placeholder={`Tell me about your ${selectedTopic.toLowerCase()}...`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div>
                <button type="submit" className="btn-primary" style={{ background: "none", border: "none" }}>
                  Send inquiry
                </button>
              </div>
              {status && (
                <p role="status" style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", opacity: 0.8 }}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
