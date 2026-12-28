import { Download, Github, Globe, Linkedin, Mail, Phone } from "lucide-react";
import { resume } from "@/content/resume";
import { Container } from "@/components/layout/Container";
import styles from "./ResumePage.module.css";

export function ResumePage() {
  return (
    <article className={styles.article}>
      <Container>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Resume</p>
            <h1 className={styles.name}>{resume.name}</h1>
            <p className={styles.title}>{resume.headline}</p>
            <p className={styles.focus}>{resume.focus}</p>
          </div>
          <a href="/resume.pdf" className={styles.download} download>
            <Download size={16} aria-hidden="true" />
            Download PDF
          </a>
        </header>

        <ul className={styles.contact} role="list">
          <li>
            <a href={`mailto:${resume.email}`} className={styles.contactLink}>
              <Mail size={16} aria-hidden="true" />
              {resume.email}
            </a>
          </li>
          <li>
            <a href={`tel:${resume.phone}`} className={styles.contactLink}>
              <Phone size={16} aria-hidden="true" />
              {resume.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={resume.linkedin}
              className={styles.contactLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} aria-hidden="true" />
              {resume.linkedinLabel}
            </a>
          </li>
          <li>
            <a
              href={resume.website}
              className={styles.contactLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe size={16} aria-hidden="true" />
              {resume.websiteLabel}
            </a>
          </li>
          <li>
            <a
              href={resume.github}
              className={styles.contactLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} aria-hidden="true" />
              {resume.githubLabel}
            </a>
          </li>
        </ul>

        <section className={styles.section} aria-labelledby="resume-summary">
          <h2 id="resume-summary" className={styles.sectionTitle}>
            Summary
          </h2>
          <p className={styles.prose}>{resume.summary}</p>
        </section>

        <section className={styles.section} aria-labelledby="resume-experience">
          <h2 id="resume-experience" className={styles.sectionTitle}>
            Experience
          </h2>
          <div className={styles.roles}>
            {resume.experience.map((role) => (
              <article key={`${role.title}-${role.dates}`} className={styles.role}>
                <div className={styles.roleHeader}>
                  <div>
                    <h3 className={styles.roleTitle}>{role.title}</h3>
                    <p className={styles.roleMeta}>
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <p className={styles.roleDates}>{role.dates}</p>
                </div>
                <ul className={styles.highlights}>
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="resume-education">
          <h2 id="resume-education" className={styles.sectionTitle}>
            Education
          </h2>
          <ul className={styles.highlights}>
            {resume.education.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="resume-skills">
          <h2 id="resume-skills" className={styles.sectionTitle}>
            Skills
          </h2>
          <dl className={styles.skills}>
            {resume.skills.map((group) => (
              <div key={group.title} className={styles.skillGroup}>
                <dt className={styles.skillTitle}>{group.title}</dt>
                <dd className={styles.skillItems}>{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Container>
    </article>
  );
}
