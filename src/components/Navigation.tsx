import { NavLink } from 'react-router-dom';
import { 
  Home, 
  GitBranch, 
  BookOpen, 
  ShieldCheck, 
  Wrench, 
  Activity,
  Menu,
  X,
  User,
  Zap
} from 'lucide-react';
import { useState } from 'react';
import { navigationItems } from '@/data/portalData';
import { ThemeToggle } from './ThemeToggle';

const iconMap = {
  home: Home,
  'git-branch': GitBranch,
  'book-open': BookOpen,
  'shield-check': ShieldCheck,
  wrench: Wrench,
  activity: Activity,
};

export const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-elevated/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/logo.png" 
              alt="DevOps HQ Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-xl font-semibold text-text-primary">PIPE HQ</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'nav-link-active' : ''} flex items-center space-x-2`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Theme Toggle & User Avatar */}
          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle />
            <button className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center hover:bg-brand-primary-dark transition-colors">
              <User className="w-4 h-4 text-text-inverse" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-hover text-text-secondary hover:text-text-primary hover:bg-active transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in-down">
            <div className="flex flex-col space-y-2">
              {navigationItems.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'nav-link-active' : ''} flex items-center space-x-3`
                    }
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
              <div className="pt-2 mt-2 border-t border-border">
                <div className="flex items-center justify-between w-full nav-link">
                  <div className="flex items-center space-x-3">
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </div>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};