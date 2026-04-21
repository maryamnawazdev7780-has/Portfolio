import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-600 bg-blue-50 dark:bg-blue-900/20 rounded-full uppercase"
          >
            {t('hero.greeting')}
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-zinc-900 dark:text-white mb-6 leading-[0.9]">
            Kinz Shaheen<br />
            <span className="text-gradient">{t('hero.title')}</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-lg leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center space-x-2 transition-colors shadow-lg shadow-blue-600/20"
            >
              <span>{t('hero.cta_projects')}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/cv.pdf"
              download
              className="px-8 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl font-semibold flex items-center space-x-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden border-8 border-white dark:border-zinc-900 shadow-2xl">
            <img
              src="https://i.pinimg.com/736x/d4/2c/bd/d42cbd3e004021fa7b2491cbd52ca915.jpg"
              alt="Developer"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-600 rounded-2xl -z-0 rotate-12" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-zinc-900 dark:bg-white rounded-2xl -z-0 -rotate-12" />
        </motion.div>
      </div>
    </section>
  );
}
