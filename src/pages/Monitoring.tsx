import { Layout } from '@/components/Layout';
import { Activity, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const Monitoring = () => {
  const metrics = [
    { label: 'System Uptime', value: '99.9%', status: 'good', change: '+0.1%' },
    { label: 'Response Time', value: '245ms', status: 'good', change: '-12ms' },
    { label: 'Active Alerts', value: '2', status: 'warning', change: '-3' },
    { label: 'Deployments Today', value: '12', status: 'good', change: '+4' }
  ];

  const dashboards = [
    {
      name: 'Infrastructure Overview',
      description: 'High-level view of all systems and services',
      url: '#',
      metrics: 24
    },
    {
      name: 'Application Performance',
      description: 'Real-time application metrics and performance data',
      url: '#',
      metrics: 18
    },
    {
      name: 'Security Monitoring',
      description: 'Security events and compliance monitoring',
      url: '#',
      metrics: 12
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in-up">
          <div className="flex items-center space-x-3 mb-4">
            <Activity className="w-8 h-8 text-brand-primary" />
            <h1 className="text-3xl font-bold text-text-primary">Monitoring</h1>
          </div>
          <p className="text-text-secondary text-lg mb-8">
            Real-time system monitoring, metrics, and performance dashboards
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <div key={metric.label} className={`card-base p-6 animate-fade-in-up animate-stagger-${index % 3 + 1}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-muted">{metric.label}</span>
                {metric.status === 'good' ? (
                  <CheckCircle className="w-4 h-4 text-brand-success" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-brand-warning" />
                )}
              </div>
              <div className="flex items-end space-x-2">
                <span className="text-2xl font-bold text-text-primary">{metric.value}</span>
                <span className={`text-sm font-medium ${metric.status === 'good' ? 'text-brand-success' : 'text-brand-warning'}`}>
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboards */}
        <div className="grid gap-6 mb-12">
          {dashboards.map((dashboard, index) => (
            <div key={dashboard.name} className={`card-base card-interactive p-6 animate-fade-in-up animate-stagger-${index % 3 + 1}`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{dashboard.name}</h3>
                  <p className="text-text-secondary mb-4">{dashboard.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-text-muted">
                    <span className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{dashboard.metrics} metrics</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <CheckCircle className="w-4 h-4 text-brand-success" />
                      <span>Active</span>
                    </span>
                  </div>
                </div>
                <button className="btn-ghost">
                  View Dashboard
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="card-base p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Custom Dashboards</h3>
            <p className="text-text-secondary mb-6">
              Need a custom dashboard for your team or project? We can help you create tailored monitoring solutions.
            </p>
            <button className="btn-hero">
              Request Custom Dashboard
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Monitoring;