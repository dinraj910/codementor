'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const router = useRouter()

  const handleSearch = async (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setIsSearching(true)
      // Simulate search delay
      await new Promise(resolve => setTimeout(resolve, 500))
      setIsSearching(false)
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    
    // Show suggestions when typing
    if (value.length > 2) {
      const filteredSuggestions = allSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filteredSuggestions.slice(0, 5))
      setShowSuggestions(true)
    } else {
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion)
    setShowSuggestions(false)
    router.push(`/search?q=${encodeURIComponent(suggestion)}`)
  }

  const popularSearches = [
    'Python Basics', 'JavaScript Arrays', 'Sorting Algorithms', 
    'React Hooks', 'Data Structures', 'Machine Learning'
  ]

  const allSuggestions = [
    'Python Basics', 'JavaScript Arrays', 'Sorting Algorithms', 'React Hooks',
    'Data Structures', 'Machine Learning', 'Web Development', 'API Design',
    'Database Design', 'Object Oriented Programming', 'Functional Programming',
    'Algorithms and Complexity', 'Frontend Development', 'Backend Development',
    'Mobile App Development', 'DevOps', 'Git and Version Control',
    'Testing and Debugging', 'Security Fundamentals', 'Cloud Computing'
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Find Your Learning Path
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300 sm:mt-4">
            🔍 Search through thousands of tutorials and find exactly what you need to learn
          </p>
        </div>

        <form onSubmit={handleSearch} className="mt-8 relative">
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={handleInputChange}
              onFocus={() => searchQuery.length > 2 && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              className="block w-full pl-12 pr-20 py-5 text-lg border-2 border-gray-300 dark:border-gray-600 rounded-2xl leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 shadow-lg transition-all duration-300"
              placeholder="Search tutorials, algorithms, concepts..."
            />
            <div className="absolute inset-y-0 right-0 flex items-center">
              <button
                type="submit"
                disabled={isSearching || !searchQuery.trim()}
                className="inline-flex items-center px-8 py-5 border border-transparent text-lg font-medium rounded-r-2xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Search'
                )}
              </button>
            </div>

            {/* Search Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-xl z-50 max-h-60 overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                  >
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      {suggestion}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </form>

        {/* Popular Searches */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 font-medium">🔥 Popular searches:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {popularSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => {
                  setSearchQuery(search)
                  router.push(`/search?q=${encodeURIComponent(search)}`)
                }}
                className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-blue-50 dark:hover:bg-gray-600 hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
              >
                <span className="mr-1">#</span>
                {search}
              </button>
            ))}
          </div>
        </div>

        {/* Search Statistics */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">500+</div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">Tutorials Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">50+</div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">Programming Languages</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">100K+</div>
              <div className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-1">Students Learning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
