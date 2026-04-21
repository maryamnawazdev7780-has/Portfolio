import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-white">
          PORTFOLIO<span className="text-blue-600">.</span>
        </div>

        <p className="text-zinc-500 dark:text-zinc-500 text-sm">
          © {year} Kinz Shaheen. {t('footer.rights')}
        </p>

        <div className="flex items-center space-x-6">
          <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
