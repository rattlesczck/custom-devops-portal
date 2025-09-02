import { ExternalLink, Github, ShieldCheck, PlayCircle, BarChart3, Cloud, AlertTriangle, Package, Layers } from 'lucide-react';
import { quickLinks } from '@/data/portalData';

const iconMap = {
  github: Github,
  'shield-check': ShieldCheck,
  'play-circle': PlayCircle,
  'bar-chart-3': BarChart3,
  cloud: Cloud,
  'alert-triangle': AlertTriangle,
  package: Package,
  layers: Layers,
};

const categoryColors = {
  tools: 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800',
  repositories: 'bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-950 dark:text-purple-400 dark:border-purple-800',
  monitoring: 'bg-green-50 text-green-600 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800',
  security: 'bg-red-50 text-red-600 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800',
};

export const QuickLinks = () => {
  const handleLinkClick = (url: string, external?: boolean) => {
    if (external) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8 animate-fade-in-up">
        <h2 className="text-2xl font-semibold text-text-primary mb-3">Quick Links</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Fast access to your most-used DevOps tools and services
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {quickLinks.map((link, index) => {
          const Icon = iconMap[link.icon as keyof typeof iconMap];
          return (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.url, link.external)}
              className={`card-base card-interactive p-6 text-left group animate-fade-in-up animate-stagger-${index % 3 + 1}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-brand-primary" />
                </div>
                {link.external && (
                  <ExternalLink className="w-4 h-4 text-text-muted group-hover:text-brand-primary transition-colors" />
                )}
              </div>
              
              <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-brand-primary transition-colors">
                {link.title}
              </h3>
              
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                {link.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${categoryColors[link.category]}`}>
                  {link.category}
                </span>
                <div className="w-6 h-6 rounded-full bg-brand-primary/20 flex items-center justify-center group-hover:bg-brand-primary group-hover:scale-110 transition-all">
                  <div className="w-2 h-2 bg-brand-primary rounded-full group-hover:bg-text-inverse" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};