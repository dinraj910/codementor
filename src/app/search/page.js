'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import ImageWithFallback from '../../components/ImageWithFallback'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    // Mock search results
    const mockResults = [
      {
        id: 1,
        title: 'Python Basics - Variables and Data Types',
        type: 'course',
        description: 'Learn the fundamentals of Python programming including variables, data types, and basic operations.',
        category: 'Python',
        difficulty: 'Beginner',
        duration: '2 hours',
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        href: '/courses/python-basics'
      },
      {
        id: 2,
        title: 'JavaScript Arrays and Methods',
        type: 'tutorial',
        description: 'Master JavaScript array methods like map, filter, reduce, and more with practical examples.',
        category: 'JavaScript',
        difficulty: 'Intermediate',
        duration: '1.5 hours',
        image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        href: '/courses/javascript-arrays'
      },
      {
        id: 3,
        title: 'Sorting Algorithms Visualization',
        type: 'algorithm',
        description: 'Interactive visualization of sorting algorithms including bubble sort, quick sort, and merge sort.',
        category: 'Algorithms',
        difficulty: 'Intermediate',
        duration: '3 hours',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        href: '/algorithms'
      },
      {
        id: 4,
        title: 'React Hooks Complete Guide',
        type: 'course',
        description: 'Comprehensive guide to React Hooks including useState, useEffect, useContext, and custom hooks.',
        category: 'React',
        difficulty: 'Advanced',
        duration: '4 hours',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        href: '/courses/react-hooks'
      },
      {
        id: 5,
        title: 'Data Structures: Arrays and Lists',
        type: 'tutorial',
        description: 'Understanding arrays, linked lists, and their implementations in various programming languages.',
        category: 'Data Structures',
        difficulty: 'Intermediate',
        duration: '2.5 hours',
        image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        href: '/courses/data-structures'
      },
      {
        id: 6,
        title: 'Machine Learning with Python',
        type: 'course',
        description: 'Introduction to machine learning concepts and implementation using Python and popular libraries.',
        category: 'Python',
        difficulty: 'Advanced',
        duration: '6 hours',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
        href: '/courses/machine-learning'
      }
    ]
    
    const searchResults = () => {
      setLoading(true)
      // Simulate API call delay
      setTimeout(() => {
        let filtered = mockResults
        
        if (query) {
          filtered = mockResults.filter(item =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
          )
        }
        
        if (filterType !== 'all') {
          filtered = filtered.filter(item => item.type === filterType)
        }
        
        setResults(filtered)
        setLoading(false)
      }, 500)
    }

    searchResults()
  }, [query, filterType])

  const filters = [
    { key: 'all', label: 'All Results', icon: '📚' },
    { key: 'course', label: 'Courses', icon: '🎓' },
    { key: 'tutorial', label: 'Tutorials', icon: '📖' },
    { key: 'algorithm', label: 'Algorithms', icon: '🧮' }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300'
      case 'intermediate': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300'
      case 'advanced': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Search Results
          </h1>
          {query && (
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
              Showing results for: <span className="font-semibold text-blue-600 dark:text-blue-400">&quot;{query}&quot;</span>
            </p>
          )}
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 mb-8 lg:mb-0">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Filter Results
              </h3>
              <div className="space-y-2">
                {filters.map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setFilterType(filter.key)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 ${
                      filterType === filter.key
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="mr-2">{filter.icon}</span>
                    {filter.label}
                  </button>
                ))}
              </div>
              
              {/* Results Count */}
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {loading ? 'Searching...' : `${results.length} results found`}
                </p>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 bg-gray-300 dark:bg-gray-600 rounded-lg flex-shrink-0"></div>
                      <div className="flex-1 space-y-3">
                        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                        <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search terms or filters
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Back to Home
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {results.map((result) => (
                  <Link key={result.id} href={result.href}>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-1">
                      <div className="p-6">
                        <div className="flex gap-4">
                          <div className="w-24 h-24 flex-shrink-0 relative rounded-lg overflow-hidden">
                            <ImageWithFallback
                              src={result.image}
                              alt={result.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                                  {result.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                                  {result.description}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(result.difficulty)}`}>
                                  {result.difficulty}
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                  {result.category}
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                  {result.duration}
                                </span>
                              </div>
                              
                              <div className="flex items-center text-blue-600 dark:text-blue-400">
                                <span className="text-sm font-medium mr-1">Open</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
