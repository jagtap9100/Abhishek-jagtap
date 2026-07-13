import React from "react";
import styles from "./ProjectsShowcase.module.css";

const projects = [
  {
    title: "Yacht Management System",
    description:
      "A comprehensive full-stack platform designed to streamline yacht operations, scheduling, and administration. It allows admins and crew members to manage bookings, user registration, and vessel status in real-time.",
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST APIs",
    ],
    features: [
      "Yacht registration & real-time status updates",
      "Crew, booking, and customer management modules",
      "Role-based access control (RBAC) with JWT",
      "Next.js Server-Side Rendering (SSR) optimization",
    ],
    alternateTheme: false,
  },
  {
    title: "PhonePe Clone – Secure Payment Backend",
    description:
      "A highly scalable FinTech backend service simulating real-world digital payment workflows. Supports instant peer-to-peer transfers, secure PIN validation, and wallet balance operations.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Bcrypt", "API Testing"],
    features: [
      "MPIN-based secure transaction validation",
      "Wallet management with balance tracking & top-ups",
      "Peer-to-peer (P2P) instant transfer APIs",
      "Robust error handling and session security checks",
    ],
    alternateTheme: true,
  },
];

export default function ProjectsShowcase() {
  return (
    <div className={styles.container}>
      {projects.map((project, index) => (
        <div key={index} className={`${styles.card} glass-card`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <div className={styles.stack}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className={`${styles.badge} ${project.alternateTheme ? styles.badgeAlternate : ""}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <p className={styles.description}>{project.description}</p>
          <div className={styles.features}>
            <h4 className={styles.featuresTitle}>
              Key Implementation Highlights
            </h4>
            <div className={styles.featureList}>
              {project.features.map((feature, idx) => (
                <div key={idx} className={styles.featureItem}>
                  <span className={styles.bullet}>✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
