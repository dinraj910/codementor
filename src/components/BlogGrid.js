import Link from 'next/link'
import Image from 'next/image'

export default function BlogGrid() {
  const blogPosts = [
    {
      id: 'react-hooks-guide',
      title: '10 Essential React Hooks Every Developer Should Know',
      excerpt: 'Explore the most important React hooks that will transform your development workflow and make your code more efficient.',
      author: 'Sarah Johnson',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'React',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 'python-automation',
      title: 'Automate Your Daily Tasks with Python Scripts',
      excerpt: 'Learn how to create powerful automation scripts that can save you hours of manual work every day.',
      author: 'Mike Chen',
      date: '2024-01-12',
      readTime: '12 min read',
      category: 'Python',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 'javascript-performance',
      title: 'JavaScript Performance Optimization Techniques',
      excerpt: 'Discover advanced techniques to make your JavaScript applications faster and more responsive.',
      author: 'Alex Rodriguez',
      date: '2024-01-10',
      readTime: '15 min read',
      category: 'JavaScript',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 'web-security-basics',
      title: 'Web Security Fundamentals Every Developer Must Know',
      excerpt: 'Essential security practices to protect your web applications from common vulnerabilities and attacks.',
      author: 'Emily Davis',
      date: '2024-01-08',
      readTime: '10 min read',
      category: 'Security',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 'git-workflow-tips',
      title: 'Advanced Git Workflows for Team Collaboration',
      excerpt: 'Master Git branching strategies and collaboration workflows that professional development teams use.',
      author: 'David Kim',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'DevTools',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 'nodejs-best-practices',
      title: 'Node.js Best Practices for Scalable Applications',
      excerpt: 'Build robust and scalable Node.js applications with these proven best practices and patterns.',
      author: 'Lisa Wang',
      date: '2024-01-03',
      readTime: '14 min read',
      category: 'Node.js',
      image: '/api/placeholder/400/250',
      featured: true
    }
  ]

  const getCategoryColor = (category) => {
    const colors = {
      'React': 'text-cyan-600 bg-cyan-100 dark:bg-cyan-900 dark:text-cyan-300',
      'Python': 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300',
      'JavaScript': 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300',
      'Security': 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300',
      'DevTools': 'text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-300',
      'Node.js': 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900 dark:text-emerald-300'
    }
    return colors[category] || 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300'
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="space-y-8">
      {blogPosts.map((post, index) => (
        <article key={post.id} className={`group ${post.featured ? 'lg:col-span-2' : ''}`}>
          <Link href={`/blog/${post.id}`}>
            <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 ${
              post.featured ? 'lg:flex' : ''
            }`}>
              {/* Image */}
              <div className={`${post.featured ? 'lg:w-1/2' : 'w-full'} relative`}>
                <div className="h-48 lg:h-64 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                  <div className="text-white text-center">
                    <svg className="mx-auto h-16 w-16 mb-4" fill="currentColor" viewBox="0 0 100 100">
                      <rect x="10" y="20" width="80" height="60" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                      <line x1="20" y1="35" x2="60" y2="35" stroke="currentColor" strokeWidth="2"/>
                      <line x1="20" y1="45" x2="80" y2="45" stroke="currentColor" strokeWidth="2"/>
                      <line x1="20" y1="55" x2="50" y2="55" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    <p className="text-sm font-medium">Blog Image Placeholder</p>
                  </div>
                </div>
                {post.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className={`${post.featured ? 'lg:w-1/2' : 'w-full'} p-6 flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center mb-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                  </div>
                  
                  <h2 className={`${post.featured ? 'text-2xl' : 'text-xl'} font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2`}>
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center mr-2">
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                          {post.author.charAt(0)}
                        </span>
                      </div>
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span>{formatDate(post.date)}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </article>
      ))}

      {/* Load More Button */}
      <div className="text-center pt-12">
        <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-gray-700 hover:bg-blue-200 dark:hover:bg-gray-600 transition-colors duration-200">
          Load More Articles
          <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </div>
  )
}
