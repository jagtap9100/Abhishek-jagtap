import React from "react";
import styles from "./ExperienceTimeline.module.css";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "SolveAll Solutions, Pune",
    period: "Oct 2025 – Present",
    highlights: [
      "Developed and maintained full-stack applications using React, Node.js, and Tailwind CSS with responsive and user-friendly designs.",
      "Built and consumed RESTful APIs using Node.js, Express.js, and Axios for seamless frontend-backend communication.",
      "Implemented secure JWT-based authentication with access and refresh tokens, along with bcrypt for password hashing.",
      "Designed and managed databases using MongoDB and MySQL with Mongoose and Prisma ORM for efficient data handling.",
      "Created responsive and scalable UIs using Tailwind CSS, Bootstrap, and modern web standards (HTML5, CSS3).",
      "Used Git, GitHub, and GitHub Actions for version control, CI/CD, and collaborative development workflows.",
      "Optimized application performance with lazy loading, code splitting, caching strategies, and debugging using Chrome DevTools.",
      "Deployed applications on platforms like Vercel, Netlify, Render, and AWS Cloud Storage.",
      "Integrated features like file uploads using Multer/Cloudinary, role-based access control, and user profile management.",
      "Implemented state management using Redux Toolkit, Context API, and TanStack Query.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Houfy Inc, US (Remote)",
    period: "July 2023 – Jul 2025",
    highlights: [
      "Developed and maintained 5+ full-stack applications using Next.js, React.js, and Node.js.",
      "Built and integrated scalable REST APIs using Node.js, Express, and PHP, improving backend efficiency and performance.",
      "Designed relational database schemas and optimized MySQL queries for faster and more reliable data retrieval.",
      "Managed cloud deployments on AWS EC2 ensuring high availability and system reliability.",
      "Collaborated with product managers, designers, and QA teams in an agile remote environment to deliver features quickly.",
      "Implemented secure authentication systems using JWT and integrated third-party APIs for extended functionality.",
      "Worked on CI/CD pipelines and handled production deployments to streamline development workflows.",
      "Developed user-centric features while ensuring cross-browser compatibility and responsive design across devices.",
      "Utilized tools like Postman, Docker, and debugging techniques to improve development and testing processes.",
      "Troubleshot and resolved frontend and backend issues to enhance overall application stability.",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <div className={styles.timeline}>
      {experiences.map((exp, index) => (
        <div key={index} className={styles.timelineItem}>
          <div className={styles.dot} />
          <div className={`${styles.card} glass-card`}>
            <div className={styles.header}>
              <div>
                <h3 className={styles.title}>{exp.role}</h3>
                <div className={styles.company}>{exp.company}</div>
              </div>
              <span className={styles.period}>{exp.period}</span>
            </div>
            <ul className={styles.list}>
              {exp.highlights.map((highlight, idx) => (
                <li key={idx} className={styles.listItem}>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
