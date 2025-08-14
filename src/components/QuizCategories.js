'use client'

import { useState } from 'react'

export default function QuizCategories() {
  const [activeCategory, setActiveCategory] = useState('fundamentals')

  const categories = [
    { id: 'fundamentals', name: 'Programming Fundamentals', icon: '🎯', count: 25 },
    { id: 'javascript', name: 'JavaScript', icon: '🟨', count: 30 },
    { id: 'python', name: 'Python', icon: '🐍', count: 28 },
    { id: 'algorithms', name: 'Algorithms', icon: '🧮', count: 35 },
    { id: 'datastructures', name: 'Data Structures', icon: '📊', count: 22 },
    { id: 'oop', name: 'Object-Oriented Programming', icon: '🏗️', count: 18 }
  ]

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Quiz Categories
      </h2>
      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`p-6 rounded-lg border-2 transition-all duration-300 text-left ${
              activeCategory === category.id
                ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-lg transform scale-105'
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-500 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-2xl mr-3">{category.icon}</span>
                <div>
                  <h3 className={`font-semibold ${
                    activeCategory === category.id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                  }`}>
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {category.count} questions
                  </p>
                </div>
              </div>
              <svg 
                className={`w-5 h-5 transition-transform duration-200 ${
                  activeCategory === category.id ? 'text-blue-600 dark:text-blue-400 rotate-90' : 'text-gray-400'
                }`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
