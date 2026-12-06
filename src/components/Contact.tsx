
import { ArrowUpRight, Mail, Send } from "lucide-react";

export default function Contact() {
  const email = "alvarladja12@gmail.com";

  const mailLink =
    "mailto:alvarladja12@gmail.com?subject=Portfolio%20Inquiry";

  return (
    <section
      id="contact"
      className="content-section section-container"
    >
      <div className="contact-panel">
        <span className="eyebrow">04 / GET IN TOUCH</span>

        <div className="contact-status">
          <span className="status-dot"></span>
          OPEN TO OPPORTUNITIES
        </div>

        <h2>
          Let's build something <span>great.</span>
        </h2>

        <p>
          Have a project idea, collaboration opportunity,
          or just want to connect? I'd be glad to hear from you.
        </p>

        <div className="contact-actions">
          <a href={mailLink} className="primary-button">
            <Send size={17} />
            Send Me an Email
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="contact-email">
          <Mail size={17} />
          <span>Reach me directly:</span>
          <a href={mailLink}>{email}</a>
        </div>
      </div>
    </section>
  );
}
