import { Link } from 'react-router-dom';
import { ArrowRight, Shield, UserPlus, BookOpen, Network } from 'lucide-react';
import { pinnedResources } from '@/data/portalData';

const iconMap = {
  shield: Shield,
  'user-plus': UserPlus,
  'book-open': BookOpen,
  network: Network,
};

export const PinnedResources = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8 animate-fade-in-up">
        <h2 className="text-2xl font-semibold text-text-primary mb-3">Pinned Resources</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Essential guides and documentation to get you started quickly
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pinnedResources.map((resource, index) => {
          const Icon = iconMap[resource.icon as keyof typeof iconMap];
          return (
            <Link
              key={resource.id}
              to={resource.link}
              className={`card-base card-interactive p-6 group animate-fade-in-up animate-stagger-${index % 3 + 1}`}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-brand-primary" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-brand-primary transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mb-3">
                    {resource.description}
                  </p>
                  <div className="flex items-center text-brand-primary text-sm font-medium">
                    <span>Read more</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};