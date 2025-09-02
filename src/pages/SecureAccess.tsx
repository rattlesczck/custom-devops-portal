import { Layout } from '@/components/Layout';
import { Shield, Key, Lock, AlertTriangle, CheckCircle } from 'lucide-react';

const SecureAccess = () => {
  const accessSteps = [
    {
      title: 'VPN Connection',
      description: 'Connect to the corporate VPN before accessing any production systems',
      icon: Shield,
      status: 'required'
    },
    {
      title: 'SSH Key Setup',
      description: 'Generate and register your SSH keys for secure server access',
      icon: Key,
      status: 'required'
    },
    {
      title: 'MFA Configuration',
      description: 'Enable multi-factor authentication for all sensitive services',
      icon: Lock,
      status: 'required'
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in-up">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-8 h-8 text-brand-primary" />
            <h1 className="text-3xl font-bold text-text-primary">Secure Access</h1>
          </div>
          <p className="text-text-secondary text-lg mb-8">
            Essential security protocols and access instructions for production systems
          </p>
        </div>

        {/* Security Notice */}
        <div className="card-base p-6 mb-8 border-l-4 border-brand-warning bg-brand-warning/5 animate-fade-in-up">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-brand-warning flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Security First</h3>
              <p className="text-text-secondary">
                All production access requires proper authentication and authorization. Never share credentials or bypass security protocols.
              </p>
            </div>
          </div>
        </div>

        {/* Access Steps */}
        <div className="grid gap-6 mb-12">
          {accessSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className={`card-base card-hover p-6 animate-fade-in-up animate-stagger-${index % 3 + 1}`}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-brand-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-text-primary">{step.title}</h3>
                      <CheckCircle className="w-5 h-5 text-brand-success" />
                    </div>
                    <p className="text-text-secondary mb-4">{step.description}</p>
                    <button className="btn-ghost">
                      View Setup Guide
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Access Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-base p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Production Access</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-success rounded-full" />
                <span className="text-text-secondary">Kubernetes Clusters</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-success rounded-full" />
                <span className="text-text-secondary">Database Servers</span>
              </li>
              <li className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-success rounded-full" />
                <span className="text-text-secondary">Application Servers</span>
              </li>
            </ul>
          </div>

          <div className="card-base p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Emergency Contacts</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-text-secondary">On-call Engineer: +1 (555) 123-4567</li>
              <li className="text-text-secondary">Security Team: security@company.com</li>
              <li className="text-text-secondary">DevOps Lead: devops-lead@company.com</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SecureAccess;