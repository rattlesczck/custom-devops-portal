import { Layout } from '@/components/Layout';
import { GitBranch, Star, GitFork, Clock } from 'lucide-react';

const Repositories = () => {
  const repos = [
    {
      name: 'infrastructure-terraform',
      description: 'Core infrastructure as code using Terraform modules',
      language: 'HCL',
      stars: 23,
      forks: 8,
      updated: '2 days ago'
    },
    {
      name: 'kubernetes-configs',
      description: 'Kubernetes manifests and Helm charts for all services',
      language: 'YAML',
      stars: 15,
      forks: 5,
      updated: '5 days ago'
    },
    {
      name: 'ci-cd-pipelines',
      description: 'Reusable CI/CD pipeline templates and workflows',
      language: 'YAML',
      stars: 31,
      forks: 12,
      updated: '1 week ago'
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in-up">
          <h1 className="text-3xl font-bold text-text-primary mb-4">Repositories</h1>
          <p className="text-text-secondary text-lg mb-8">
            Access our organization's code repositories and project documentation
          </p>
        </div>

        <div className="grid gap-6">
          {repos.map((repo, index) => (
            <div key={repo.name} className={`card-base card-hover p-6 animate-fade-in-up animate-stagger-${index % 3 + 1}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <GitBranch className="w-5 h-5 text-brand-primary" />
                    <h3 className="text-xl font-semibold text-text-primary">{repo.name}</h3>
                  </div>
                  <p className="text-text-secondary mb-4">{repo.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-text-muted">
                    <span className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-brand-primary rounded-full" />
                      <span>{repo.language}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>{repo.stars}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <GitFork className="w-4 h-4" />
                      <span>{repo.forks}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>Updated {repo.updated}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-hero">
            View All Repositories on GitHub
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Repositories;