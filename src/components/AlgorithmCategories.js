'use client'

import { useState } from 'react'

export default function AlgorithmCategories() {
  const [activeCategory, setActiveCategory] = useState('sorting')

  const categories = [
    { id: 'sorting', name: 'Sorting Algorithms', icon: '📊', description: 'Bubble Sort, Quick Sort, Merge Sort, Heap Sort' },
    { id: 'searching', name: 'Searching Algorithms', icon: '🔍', description: 'Linear Search, Binary Search, DFS, BFS' },
    { id: 'tree', name: 'Tree Traversals', icon: '🌳', description: 'Inorder, Preorder, Postorder, Level Order' },
    { id: 'graph', name: 'Graph Algorithms', icon: '🕸️', description: 'Dijkstra, A*, Kruskal, Prim' },
    { id: 'dynamic', name: 'Dynamic Programming', icon: '🧩', description: 'Fibonacci, Knapsack, LCS, Edit Distance' }
  ]

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Choose Algorithm Category
      </h2>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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
            <div className="text-3xl mb-3">{category.icon}</div>
            <h3 className={`font-semibold mb-2 ${
              activeCategory === category.id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
            }`}>
              {category.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {category.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
