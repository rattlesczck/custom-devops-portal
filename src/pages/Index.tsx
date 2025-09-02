import { Layout } from '@/components/Layout';
import { SearchBar } from '@/components/SearchBar';
import { PinnedResources } from '@/components/PinnedResources';
import { QuickLinks } from '@/components/QuickLinks';
import { RecentUpdates } from '@/components/RecentUpdates';

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-down">
            <h1 className="text-4xl lg:text-6xl font-bold text-text-primary mb-6">
              Welcome to <span className="text-transparent bg-clip-text bg-gradient-primary">PIPE HQ</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed">
              Your centralized hub for documentation, tools, secure access, and everything you need to succeed in our DevOps ecosystem.
            </p>
          </div>
          
          {/* Search Bar */}
          <SearchBar />
        </div>
      </section>

      {/* Pinned Resources */}
      <PinnedResources />

      {/* Quick Links */}
      <QuickLinks />

      {/* Recent Updates */}
      <RecentUpdates />

      {/* Footer */}
      <footer className="bg-surface border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-text-inverse font-bold text-sm">DH</span>
              </div>
              <span className="text-xl font-semibold text-text-primary">DevOps HQ</span>
            </div>
            <p className="text-text-muted text-sm">
              Built with craze for our amazing team!
            </p>
          </div>
        </div>
      </footer>
    </Layout>
  );
};

export default Index;
