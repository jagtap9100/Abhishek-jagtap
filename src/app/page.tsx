import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SkillsGrid from "@/components/SkillsGrid";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section id="home" className={`${styles.hero} animate-fade-in`}>
          <div className={styles.heroContent}>
            <span className={styles.heroTagline}>Full Stack Developer</span>
            <h1 className={styles.heroTitle}>
              Hi, I&apos;m{" "}
              <span className="gradient-text">Abhishek Jagtap</span>
            </h1>
            <p className={styles.heroDescription}>
              A Full Stack Developer with around 3 years of experience in
              building scalable web applications. Specialized in React, Next.js,
              Node.js, and crafting highly responsive, performance-optimized
              user interfaces.
            </p>
            <div className={styles.heroButtons}>
              <a href="#contact" className="btn btn-primary">
                Get in Touch
              </a>
              <a
                href="/ABHISHEK_RESUME.pdf"
                download="Abhishek_Frontend_Resume.pdf"
                className="btn btn-secondary"
              >
                Download Resume
              </a>
              <a href="#projects" className="btn btn-secondary">
                View My Projects
              </a>
            </div>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>3+</span>
                <span className={styles.statLabel}>Years Experience</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>15+</span>
                <span className={styles.statLabel}>Tech Stack Tools</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>5+</span>
                <span className={styles.statLabel}>Applications Built</span>
              </div>
            </div>
          </div>

          {/* <div className={styles.heroImageContainer}>
            <div className={styles.avatarWrapper}>
              <Image
                src="/profileimg.png"
                alt="Abhishek Jagtap"
                fill
                priority
                className={styles.heroImage}
                sizes="(max-width: 768px) 100vw, 320px"
              />
            </div>
            <div className={styles.avatarGlow} />
          </div> */}
        </section>

        {/* About Section */}
        <section id="about">
          <h2 className={styles.sectionTitle}>About Me</h2>
          <p className={styles.sectionSubtitle}>
            My background, philosophy, and professional journey.
          </p>
          <div className={`${styles.aboutCard} glass-card`}>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutText}>
                <p>
                  I am a passionate Full Stack Developer with an engineering
                  background (B-Tech in PES College of Engineering, Phaltan,
                  CGPA 8.16). I specialize in designing and delivering
                  high-quality web applications across the entire software
                  development lifecycle.
                </p>
                <p>
                  My core strengths include developing scalable RESTful APIs,
                  securing applications using JWT-based token mechanisms,
                  designing relational/non-relational databases, and using
                  Docker, GitHub Actions, and Git for reliable CI/CD pipelines.
                </p>
                <p>
                  Whether working in collaborative team settings or remote
                  environments (as done for US-based Houfy Inc), I maintain high
                  code standards, optimize application load speeds, and focus
                  heavily on user-centric design paradigms.
                </p>
              </div>
              <div className={styles.aboutDetailsList}>
                <div className={styles.aboutDetailsItem}>
                  <span className={styles.aboutDetailsLabel}>Education</span>
                  <span className={styles.aboutDetailsValue}>
                    B-TECH (CGPA: 8.16/10)
                  </span>
                </div>
                <div className={styles.aboutDetailsItem}>
                  <span className={styles.aboutDetailsLabel}>Email</span>
                  <span className={styles.aboutDetailsValue}>
                    abhishek.wdeveloper@gmail.com
                  </span>
                </div>
                <div className={styles.aboutDetailsItem}>
                  <span className={styles.aboutDetailsLabel}>Phone</span>
                  <span className={styles.aboutDetailsValue}>
                    +91 8830858008
                  </span>
                </div>
                <div className={styles.aboutDetailsItem}>
                  <span className={styles.aboutDetailsLabel}>Location</span>
                  <span className={styles.aboutDetailsValue}>Pune, India</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience">
          <h2 className={styles.sectionTitle}>Work Experience</h2>
          <p className={styles.sectionSubtitle}>
            My professional career timeline and primary engineering
            contributions.
          </p>
          <ExperienceTimeline />
        </section>

        {/* Projects Section */}
        <section id="projects">
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionSubtitle}>
            Highlighting some of the full-stack systems and secure services I
            have engineered.
          </p>
          <ProjectsShowcase />
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2 className={styles.sectionTitle}>Technical Expertise</h2>
          <p className={styles.sectionSubtitle}>
            Categorized overview of engineering tools, frameworks, and
            programming languages I use.
          </p>
          <SkillsGrid />
        </section>

        {/* Contact Section */}
        <section id="contact">
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <p className={styles.sectionSubtitle}>
            Have a project in mind, a job opening, or want to discuss full-stack
            development? Reach out!
          </p>
          <div className={`${styles.contactCard} glass-card`}>
            <div className={styles.contactGrid}>
              <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                  <span className={styles.contactLabel}>Email Me</span>
                  <a
                    href="mailto:abhishek.wdeveloper@gmail.com"
                    className={styles.contactValue}
                  >
                    abhishek.wdeveloper@gmail.com
                  </a>
                </div>
                <div className={styles.contactItem}>
                  <span className={styles.contactLabel}>Call Me</span>
                  <a href="tel:8830858008" className={styles.contactValue}>
                    +91 8830858008
                  </a>
                </div>
              </div>
              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <a
                  href="mailto:abhishek.wdeveloper@gmail.com"
                  className="btn btn-primary"
                  style={{ width: "100%", maxWidth: "300px" }}
                >
                  Send a Direct Message
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
