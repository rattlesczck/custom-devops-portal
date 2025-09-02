
export interface QuickLink {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: string;
  category: 'tools' | 'repositories' | 'monitoring' | 'security';
  external?: boolean;
}

export interface PinnedResource {
  id: string;
  title: string;
  description: string;
  link: string;
  icon: string;
  priority: 'high' | 'medium' | 'low';
}

export interface RecentUpdate {
  id: string;
  title: string;
  date: string;
  type: 'feature' | 'update' | 'documentation' | 'announcement';
}

export const quickLinks: QuickLink[] = [
  {
    id: 'github',
    title: 'GitHub Repositories',
    description: 'Access our organization repositories and project code',
    url: 'https://github.com',
    icon: 'github',
    category: 'repositories',
    external: true
  },
  {
    id: 'vault',
    title: 'HashiCorp Vault',
    description: 'Secure secrets management and access control',
    url: 'https://vault.example.com',
    icon: 'shield-check',
    category: 'security',
    external: true
  },
  {
    id: 'jenkins',
    title: 'Jenkins CI/CD',
    description: 'Build pipelines and deployment automation',
    url: 'https://jenkins.example.com',
    icon: 'play-circle',
    category: 'tools',
    external: true
  },
  {
    id: 'grafana',
    title: 'Grafana Dashboards',
    description: 'System metrics and performance monitoring',
    url: 'https://grafana.example.com',
    icon: 'bar-chart-3',
    category: 'monitoring',
    external: true
  },
  {
    id: 'terraform',
    title: 'Terraform Cloud',
    description: 'Infrastructure as Code management platform',
    url: 'https://terraform.example.com',
    icon: 'cloud',
    category: 'tools',
    external: true
  },
  {
    id: 'pagerduty',
    title: 'PagerDuty',
    description: 'Incident response and on-call management',
    url: 'https://pagerduty.example.com',
    icon: 'alert-triangle',
    category: 'monitoring',
    external: true
  },
  {
    id: 'docker',
    title: 'Docker Registry',
    description: 'Container image repository and management',
    url: 'https://docker.example.com',
    icon: 'package',
    category: 'tools',
    external: true
  },
  {
    id: 'kubernetes',
    title: 'Kubernetes Dashboard',
    description: 'Container orchestration and cluster management',
    url: 'https://k8s.example.com',
    icon: 'layers',
    category: 'tools',
    external: true
  }
];

export const pinnedResources: PinnedResource[] = [
  {
    id: 'secure-access',
    title: '🔐 Secure Access Guide',
    description: 'Essential security protocols and VPN setup instructions for accessing production systems',
    link: '/secure-access',
    icon: 'shield',
    priority: 'high'
  },
  {
    id: 'onboarding',
    title: '🚀 Developer Onboarding',
    description: 'Complete checklist for new team members to get up and running quickly',
    link: '/onboarding',
    icon: 'user-plus',
    priority: 'high'
  },
  {
    id: 'runbooks',
    title: '📖 DevOps Runbooks',
    description: 'Step-by-step procedures for common operational tasks and incident response',
    link: '/documentation/runbooks',
    icon: 'book-open',
    priority: 'medium'
  },
  {
    id: 'architecture',
    title: '🏗️ System Architecture',
    description: 'High-level overview of our infrastructure and service dependencies',
    link: '/documentation/architecture',
    icon: 'network',
    priority: 'medium'
  }
];

export const recentUpdates: RecentUpdate[] = [
  {
    id: '1',
    title: 'New Monitoring Guide Published',
    date: 'September 1, 2024',
    type: 'documentation'
  },
  {
    id: '2',
    title: 'Terraform Module Library Updated',
    date: 'August 30, 2024',
    type: 'update'
  },
  {
    id: '3',
    title: 'Security Compliance Dashboard Added',
    date: 'August 28, 2024',
    type: 'feature'
  },
  {
    id: '4',
    title: 'Q3 Infrastructure Review Complete',
    date: 'August 25, 2024',
    type: 'announcement'
  },
  {
    id: '5',
    title: 'New CI/CD Pipeline Templates Available',
    date: 'August 23, 2024',
    type: 'feature'
  }
];

export const navigationItems = [
  { name: 'Home', href: '/', icon: 'home' },
  { name: 'Repositories', href: '/repositories', icon: 'git-branch' },
  { name: 'Documentation', href: '/documentation', icon: 'book-open' },
  { name: 'Secure Access', href: '/secure-access', icon: 'shield-check' },
  { name: 'Tools', href: '/tools', icon: 'wrench' },
  { name: 'Monitoring', href: '/monitoring', icon: 'activity' }
];