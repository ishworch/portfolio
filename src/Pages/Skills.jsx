
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Icon } from '@iconify/react';

function Skills({ darkMode }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const skills = [
    { name: "JavaScript", icon: "catppuccin:javascript" },
    { name: "React", icon: "devicon:react" },
    { name: "Python", icon: "catppuccin:python" },
    { name: "Canva", icon: "thesvg-color:canva" },
    { name: "Node.js", icon: "selfhst:node-js" },
    { name: "MongoDB", icon: "thesvg-color:mongo-express" },
    { name: "MySQL", icon: "bxl:my-sql" },
    { name: "Git", icon: "catppuccin:git" },
    { name: "Figma", icon: "catppuccin:figma" },
    { name: "Cybersecurity", icon: "pixel:cybersecurity" }
  ];

  return (
    <motion.section
      className={`page-section skills-section ${darkMode ? 'dark-section' : ''}`}
      id="skills"
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="section-heading">
        <p>What I Work With</p>
      </div>

      <motion.div
        className="skills-grid"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
      >
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1 }
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <Icon
              icon={skill.icon}
              className="skill-icon"
              width="40"
              height="40"
            />
            <h3>{skill.name}</h3>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}

export default Skills;
