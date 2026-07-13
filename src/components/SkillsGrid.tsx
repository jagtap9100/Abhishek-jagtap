import React from "react";
import styles from "./SkillsGrid.module.css";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: "💻",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Redux",
      "Context API",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend Development",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "CodeIgniter (PHP)", "Java"],
  },
  {
    title: "Databases & ORMs",
    icon: "🗄️",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Sequelize ORM",
      "Prisma ORM",
      "Mongoose",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      "Docker (Basic)",
      "Vercel",
      "Netlify",
      "Render",
      "GitHub Actions",
      "CI/CD",
      "AWS EC2",
      "AWS S3",
    ],
  },
  {
    title: "Testing Frameworks",
    icon: "🧪",
    skills: [
      "JUnit (Unit Testing)",
      "React Testing Library",
      "Jest",
      "API Testing (Postman, Swagger)",
    ],
  },
  {
    title: "Auth & Security",
    icon: "🔒",
    skills: [
      "JWT",
      "OAuth 2.0",
      "bcrypt",
      "Session/Cookie Management",
      "Role-Based Access Control",
    ],
  },
  {
    title: "Agile & SDLC",
    icon: "📈",
    skills: ["Scrum", "Sprint Planning", "Jira-based Agile workflows", "SDLC"],
  },
];

export default function SkillsGrid() {
  return (
    <div className={styles.grid}>
      {skillCategories.map((category) => (
        <div key={category.title} className={`${styles.card} glass-card`}>
          <h3 className={styles.categoryTitle}>
            <span className={styles.icon}>{category.icon}</span>
            {category.title}
          </h3>
          <div className={styles.skillsList}>
            {category.skills.map((skill) => (
              <span key={skill} className={styles.skillItem}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
