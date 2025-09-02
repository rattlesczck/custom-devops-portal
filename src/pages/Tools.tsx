import { Layout } from '@/components/Layout';
import { Wrench, ExternalLink } from 'lucide-react';
import { QuickLinks } from '@/components/QuickLinks';

const Tools = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-fade-in-up">
          <div className="flex items-center space-x-3 mb-4">
            <Wrench className="w-8 h-8 text-brand-primary" />
            <h1 className="text-3xl font-bold text-text-primary">DevOps Tools</h1>
          </div>
          <p className="text-text-secondary text-lg mb-8">
            Direct access to all the tools and services used by our DevOps team
          </p>
        </div>

        <QuickLinks />

        <div className="mt-12">
          <div className="card-base p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-text-primary mb-4">Need a new tool?</h3>
            <p className="text-text-secondary mb-6">
              If you need access to a tool that's not listed here, or want to suggest a new addition to our toolchain, let us know.
            </p>
            <button className="btn-hero">
              Request Tool Access
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Tools;