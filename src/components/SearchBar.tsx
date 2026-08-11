import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading?: boolean;
  size?: 'default' | 'large';
}

export default function SearchBar({ onSearch, isLoading = false, size = 'default' }: SearchBarProps) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (username.trim() && !isLoading) {
      onSearch(username.trim());
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const isLarge = size === 'large';

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`flex items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow focus-within:border-gray-300 focus-within:shadow-md ${
          isLarge ? 'h-14' : 'h-11'
        }`}
      >
        <div className={`flex items-center ${isLarge ? 'pl-5' : 'pl-4'}`}>
          <Search className={`text-gray-400 ${isLarge ? 'h-5 w-5' : 'h-4 w-4'}`} />
        </div>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. torvalds"
          disabled={isLoading}
          className={`flex-1 border-none bg-transparent outline-none placeholder:text-gray-400 disabled:opacity-60 ${
            isLarge ? 'px-4 text-base' : 'px-3 text-sm'
          }`}
          aria-label="GitHub username"
          id="github-username-input"
        />
        <button
          type="submit"
          disabled={!username.trim() || isLoading}
          className={`flex items-center gap-2 whitespace-nowrap font-medium text-white transition-all disabled:opacity-50 ${
            isLarge
              ? 'mr-1.5 rounded-lg bg-gray-900 px-6 py-2.5 text-sm hover:bg-gray-800'
              : 'mr-1 rounded-lg bg-gray-900 px-4 py-2 text-sm hover:bg-gray-800'
          }`}
          id="analyze-profile-button"
        >
          {isLoading ? (
            <>
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Analyzing…
            </>
          ) : (
            'Analyze Profile'
          )}
        </button>
      </div>
    </form>
  );
}
