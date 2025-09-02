import { Search } from 'lucide-react';

export const SearchBar = () => {
  return (
    <div className="relative max-w-2xl mx-auto animate-fade-in-up">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
        <input
          type="text"
          placeholder="Search docs, tools, or repos..."
          className="search-input pl-12"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-primary rounded-xl opacity-0 -z-10 blur-xl transition-opacity duration-300 group-hover:opacity-20" />
    </div>
  );
};