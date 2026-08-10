import { useState, useEffect, useCallback, useRef } from "react";
import { Search as SearchIcon, X, Users, Sparkles, Filter } from "lucide-react";
import { searchUsers } from "../services/userService.js";
import UserCard from "../components/UserCard.jsx";
import { UserRowSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const debounceRef = useRef(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved).slice(0, 5));
      } catch (e) {
        setRecentSearches([]);
      }
    }
  }, []);

  const runSearch = useCallback(async (q) => {
    if (!q.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const users = await searchUsers(q.trim());
      setResults(users);
      
      // Save to recent searches
      if (users.length > 0) {
        const newRecent = [q.trim(), ...recentSearches.filter(s => s !== q.trim())].slice(0, 5);
        setRecentSearches(newRecent);
        localStorage.setItem('recentSearches', JSON.stringify(newRecent));
      }
    } catch (error) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [recentSearches]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => runSearch(query), 350);
    return () => clearTimeout(debounceRef.current);
  }, [query, runSearch]);

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleRecentSearchClick = (term) => {
    setQuery(term);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg shadow-emerald-500/20">
          <Users size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Search
          </h1>
          <p className="text-sm text-gray-500">Find people to connect with</p>
        </div>
      </div>

      {/* Search Input with Glassmorphism */}
      <div className="relative mb-4">
        <div className="relative bg-white/80 backdrop-blur-xl border border-emerald-100/50 rounded-2xl shadow-lg shadow-emerald-500/5 transition-all duration-300 focus-within:shadow-emerald-500/10 focus-within:border-emerald-400">
          <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by username or name..."
            className="w-full pl-11 pr-12 py-3.5 bg-transparent rounded-2xl text-sm focus:outline-none placeholder:text-gray-400"
            autoFocus
          />
          {query && (
            <button 
              onClick={() => setQuery("")} 
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
            >
              <X size={16} />
            </button>
          )}
        </div>
        
        {/* Search Stats */}
        {searched && !loading && (
          <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
            <span>{results.length} {results.length === 1 ? 'result' : 'results'} found</span>
            <button className="flex items-center gap-1 text-emerald-500 hover:text-emerald-600 transition-colors duration-300">
              <Filter size={12} />
              Filter
            </button>
          </div>
        )}
      </div>

      {/* Recent Searches */}
      {!query && recentSearches.length > 0 && !searched && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-gray-500 flex items-center gap-1">
              <Sparkles size={12} className="text-emerald-400" />
              Recent Searches
            </h3>
            <button 
              onClick={clearRecentSearches}
              className="text-[10px] text-gray-400 hover:text-red-500 transition-colors duration-300"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term, index) => (
              <button
                key={index}
                onClick={() => handleRecentSearchClick(term)}
                className="px-3 py-1.5 bg-white/60 backdrop-blur-sm border border-emerald-100/50 rounded-full text-xs text-gray-600 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center gap-1">
                  <SearchIcon size={10} className="text-emerald-400" />
                  {term}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Container with Glassmorphism */}
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-emerald-500/5 border border-emerald-100/50 overflow-hidden transition-all duration-300">
        {loading && (
          <div className="p-2 space-y-1">
            <UserRowSkeleton />
            <UserRowSkeleton />
            <UserRowSkeleton />
            <UserRowSkeleton />
          </div>
        )}

        {!loading && searched && results.length === 0 && (
          <div className="py-8">
            <EmptyState 
              icon={
                <div className="p-4 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full">
                  <Users size={32} className="text-emerald-400" />
                </div>
              }
              title="No users found"
              description="Try searching a different username or name."
              action={
                <button 
                  onClick={() => setQuery("")}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all duration-300"
                >
                  <Sparkles size={16} />
                  Clear Search
                </button>
              }
            />
          </div>
        )}

        {!loading && results.map((user) => (
          <div key={user._id} className="hover:bg-emerald-50/30 transition-colors duration-200">
            <UserCard user={user} />
          </div>
        ))}
      </div>

      {/* Search Tips */}
      {!query && !searched && recentSearches.length === 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-emerald-100/50 text-center">
            <div className="text-2xl mb-2">🔍</div>
            <h4 className="text-xs font-semibold text-gray-700">Search by Username</h4>
            <p className="text-[10px] text-gray-400 mt-1">Find people by their unique handle</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-emerald-100/50 text-center">
            <div className="text-2xl mb-2">👤</div>
            <h4 className="text-xs font-semibold text-gray-700">Search by Name</h4>
            <p className="text-[10px] text-gray-400 mt-1">Find people by their full name</p>
          </div>
        </div>
      )}

      {/* Footer */}
      {searched && !loading && results.length > 0 && (
        <div className="mt-4 text-center">
          <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
            <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
            Showing {results.length} of {results.length} results
            <span className="h-1 w-1 bg-emerald-400 rounded-full"></span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Search;