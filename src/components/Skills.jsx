
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../data';

const categoryColors = {
  'Frontend': '#00f5d4',
  'Backend & Databases': '#7c3aed',
  'Programming & Tools': '#06b6d4',
};

const categoryGradients = {
  'Frontend': 'linear-gradient(135deg, #00f5d4, #06b6d4)',
  'Backend & Databases': 'linear-gradient(135deg, #7c3aed, #f0abfc)',
  'Programming & Tools': 'linear-gradient(135deg, #06b6d4, #7c3aed)',
};

const levelStyles = {
  'Project experience': {
    label: 'Project experience',
    color: '#00f5d4',
  },
  'Working knowledge': {
    label: 'Working knowledge',
    color: '#a78bfa',
  },
  'Learning': {
    label: 'Learning',
    color: '#fbbf24',
  },
};

function SkillItem({ skill, color, index, inView }) {
  const level = levelStyles[skill.level] || levelStyles['Learning'];

  return (
    <motion.div
      className="group flex items-center justify-between gap-3 py-3 border-b last:border-b-0"
      style={{ borderColor: 'var(--border-color)' }}
      initial={{ opacity: 0, x: -15 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.45,
        delay: 0.2 + index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <motion.span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{
            background: color,
            boxShadow: `0 0 8px ${color}70`,
          }}
          whileHover={{ scale: 1.8 }}
        />

        <span
          className="text-sm font-medium truncate transition-colors duration-200"
          style={{
            color: 'var(--text-primary)',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {skill.name}
        </span>
      </div>

      <span
        className="text-[10px] sm:text-[11px] font-mono whitespace-nowrap flex-shrink-0"
        style={{
          color: level.color,
          fontFamily: 'JetBrains Mono, monospace',
        }}
      >
        {level.label}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.1,
  });

  const explorationAreas = [
    'AI-powered applications',
    'LLM integration',
    'RAG fundamentals',
    'Application security',
    'OWASP fundamentals',
    'API security',
  ];

  return (
    <section
      id="skills"
      className="py-32 relative overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute left-0 top-0 text-[18vw] font-display font-bold leading-none select-none pointer-events-none opacity-[0.02]"
        style={{
          fontFamily: 'Syne, sans-serif',
          color: 'var(--text-primary)',
        }}
      >
        SKILLS
      </div>

      <div
        className="max-w-7xl mx-auto px-6 md:px-12 relative z-10"
        ref={ref}
      >
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 35 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="section-label mb-4">
            03 — Skills
          </div>

          <h2
            className="font-display font-bold leading-tight"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              color: 'var(--text-primary)',
            }}
          >
            Technologies I
            <br />
            <span className="text-gradient">work with.</span>
          </h2>

          <p
            className="mt-6 max-w-xl text-sm md:text-base leading-relaxed"
            style={{
              color: 'var(--text-muted)',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Technologies and tools I've used while building
            projects, solving problems, and improving my
            software development skills.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([category, skillList], catIndex) => {
            const color = categoryColors[category] || '#00f5d4';
            const gradient = categoryGradients[category];

            return (
              <motion.div
                key={category}
                className="rounded-2xl p-6 relative overflow-hidden group"
                style={{
                  background: 'var(--bg-panel)',
                  border: '1px solid var(--border-color)',
                }}
                initial={{ opacity: 0, y: 35 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.65,
                  delay: catIndex * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -5,
                  borderColor: `${color}65`,
                  boxShadow: `0 20px 55px ${color}12`,
                  transition: { duration: 0.25 },
                }}
              >
                {/* Top accent */}
                <motion.div
                  className="absolute top-0 left-0 h-[2px]"
                  style={{ background: gradient }}
                  initial={{ width: '0%' }}
                  animate={inView ? { width: '100%' } : {}}
                  transition={{
                    duration: 1,
                    delay: 0.3 + catIndex * 0.15,
                  }}
                />

                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold"
                    style={{
                      background: gradient,
                      color: '#020308',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {String(catIndex + 1).padStart(2, '0')}
                  </div>

                  <div>
                    <h3
                      className="text-base font-semibold"
                      style={{
                        fontFamily: 'Syne, sans-serif',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {category}
                    </h3>

                    <p
                      className="text-[10px] mt-0.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {skillList.length} technologies
                    </p>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  {skillList.map((skill, index) => (
                    <SkillItem
                      key={skill.name}
                      skill={skill}
                      color={color}
                      index={index + catIndex * 2}
                      inView={inView}
                    />
                  ))}
                </div>

                {/* Decorative gradient */}
                <div
                  className="absolute -bottom-12 -right-12 w-36 h-36 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Exploration section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="text-center mb-7">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-2"
              style={{
                color: 'var(--text-muted)',
                fontFamily: 'JetBrains Mono, monospace',
              }}
            >
              What's next
            </p>

            <h3
              className="text-lg font-semibold"
              style={{
                color: 'var(--text-primary)',
                fontFamily: 'Syne, sans-serif',
              }}
            >
              Areas I'm exploring
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {explorationAreas.map((item, index) => (
              <motion.span
                key={item}
                className="px-4 py-2.5 rounded-full text-xs font-mono"
                style={{
                  background: 'var(--bg-panel)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-muted)',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: 0.85 + index * 0.07,
                  duration: 0.4,
                }}
                whileHover={{
                  y: -3,
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                  transition: { duration: 0.2 },
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
