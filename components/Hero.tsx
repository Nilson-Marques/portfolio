import { contact } from "@/lib/data";

export default function Hero() {
  return (
    <section id="about" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Malta · Aspiring Cybersecurity Analyst</p>
        <h1 id="hero-title">Nilson<br /><span>Marques</span></h1>
        <p className="hero-intro">From emergency response to cybersecurity.</p>
        <p className="hero-summary">
          I bring over a decade of public-safety experience to security operations,
          incident response and cloud security. I&apos;m currently pursuing an MSc
          in IT Management and Cybersecurity.
        </p>
        <div className="hero-actions">
          <a className="action primary" href="#notes">Read learning notes <span aria-hidden="true">↗</span></a>
          <a className="action" href="#projects">Explore my labs</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="orbit" aria-hidden="true"><i /><i /><i /><i /><b /></div>
        <ul className="hero-topics" aria-label="Current focus">
          <li>Security operations</li>
          <li>Incident response</li>
          <li>Cloud security</li>
        </ul>
      </div>
      <dl className="hero-facts">
        <div><dt>Public safety</dt><dd>12+ years</dd></div>
        <div><dt>Postgraduate study</dt><dd>MSc in progress</dd></div>
        <div><dt>Hands-on practice</dt><dd>SOC and cloud labs</dd></div>
        <div><dt>Lab and code repositories</dt><dd><a href={contact.github}>GitHub <span aria-hidden="true">↗</span></a></dd></div>
      </dl>
    </section>
  );
}
