import { Calendar, FileText, Wrench, Megaphone, Sparkles } from 'lucide-react';
import { recentUpdates } from '@/data/portalData';

const typeConfig = {
  feature: {
    icon: Sparkles,
    color: 'text-brand-accent',
    bgColor: 'bg-brand-accent/10',
    label: 'New Feature'
  },
  update: {
    icon: Wrench,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50 dark:bg-blue-950',
    label: 'Update'
  },
  documentation: {
    icon: FileText,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50 dark:bg-purple-950',
    label: 'Documentation'
  },
  announcement: {
    icon: Megaphone,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50 dark:bg-orange-950',
    label: 'Announcement'
  }
};

export const RecentUpdates = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8 animate-fade-in-up">
        <h2 className="text-2xl font-semibold text-text-primary mb-3">Recent Updates</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Stay up to date with the latest changes and improvements
        </p>
      </div>
      
      <div className="max-w-3xl mx-auto">
        <div className="space-y-4">
          {recentUpdates.map((update, index) => {
            const config = typeConfig[update.type];
            const Icon = config.icon;
            
            return (
              <div
                key={update.id}
                className={`card-base p-6 hover:shadow-md transition-all duration-200 animate-fade-in-up animate-stagger-${index % 3 + 1}`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 ${config.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${config.color}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-text-primary mb-1">
                          {update.title}
                        </h3>
                        <div className="flex items-center space-x-3">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${config.bgColor} ${config.color}`}>
                            {config.label}
                          </span>
                          <div className="flex items-center text-sm text-text-muted">
                            <Calendar className="w-4 h-4 mr-1" />
                            <span>{update.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-8">
          <button className="btn-ghost">
            View all updates
          </button>
        </div>
      </div>
    </section>
  );
};