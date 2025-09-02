import { Layout } from '@/components/Layout';
import { BookOpen, FileText, Video, ExternalLink } from 'lucide-react';

const Documentation = () => {
  const docSections = [
    {
      title: 'Getting Started',
      description: 'Essential guides for new team members',
      icon: BookOpen,
      items: ['Onboarding Checklist', 'Development Environment Setup', 'Git Workflow Guide']
    },
    {
      title: 'Runbooks',
      description: 'Operational procedures and troubleshooting',
      icon: FileText,
      items: ['Incident Response', 'Deployment Procedures', 'Monitoring Alerts']
    },
    {
      title: 'Architecture',
      description: 'System design and technical documentation',
      icon: Video,
      items: ['System Overview', 'Service Dependencies', 'Infrastructure Diagrams']
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in-up">
          <h1 className="text-3xl font-bold text-text-primary mb-4">Documentation</h1>
          <p className="text-text-secondary text-lg mb-8">
            Comprehensive guides, runbooks, and technical documentation for our DevOps processes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {docSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className={`card-base card-hover p-6 animate-fade-in-up animate-stagger-${index % 3 + 1}`}>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary">{section.title}</h3>
                </div>
                <p className="text-text-secondary mb-4">{section.description}</p>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center space-x-2 text-sm text-text-muted hover:text-brand-primary cursor-pointer transition-colors">
                      <ExternalLink className="w-3 h-3" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="card-base p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Can't find what you're looking for?</h3>
            <p className="text-text-secondary mb-6">
              Our documentation is constantly evolving. If you need help with something specific, don't hesitate to reach out.
            </p>
            <button className="btn-hero">
              Request Documentation
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Documentation;