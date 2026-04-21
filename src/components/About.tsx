import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { skills } from '../data/portfolio';

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-zinc-900 dark:text-white">
              {t('about.title')}
            </h2>
            <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>
          </motion.div>

          <div id="skills">
            <h3 className="text-xl font-bold mb-8 text-zinc-900 dark:text-white uppercase tracking-widest text-sm">
              {t('skills.title')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex flex-col items-center text-center group hover:border-blue-500/50 transition-colors"
                >
                  <skill.icon className={`w-8 h-8 mb-3 ${skill.color} transition-transform group-hover:scale-110`} />
                  <span className="text-sm font-medium text-zinc-900 dark:text-white">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
