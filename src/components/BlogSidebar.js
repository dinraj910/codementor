import Link from 'next/link'

export default function BlogSidebar() {
  const categories = [
    { name: 'JavaScript', count: 24 },
    { name: 'Python', count: 18 },
    { name: 'React', count: 16 },
    { name: 'Node.js', count: 12 },
    { name: 'Web Development', count: 22 },
    { name: 'Data Science', count: 9 },
    { name: 'DevTools', count: 14 },
    { name: 'Security', count: 8 }
  ]

  const popularPosts = [
    {
      id: 1,
      title: 'Complete Guide to JavaScript Async/Await',
      date: '2024-01-10',
      readTime: '12 min read'
    },
    {
      id: 2,
      title: 'Building REST APIs with Node.js',
      date: '2024-01-08',
      readTime: '15 min read'
    },
    {
      id: 3,
      title: 'Python Data Analysis with Pandas',
      date: '2024-01-05',
      readTime: '18 min read'
    },
    {
      id: 4,
      title: 'React State Management Patterns',
      date: '2024-01-03',
      readTime: '10 min read'
    }
  ]

  const tags = [
    'JavaScript', 'Python', 'React', 'Node.js', 'HTML', 'CSS', 'MongoDB',
    'Express', 'Vue.js', 'TypeScript', 'Docker', 'API', 'Tutorial', 'Guide'
  ]

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Search Articles
        </h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Search blog posts..."
            className="w-full pl-10 pr-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Categories
        </h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/blog/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex items-center justify-between py-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <span>{category.name}</span>
              <span className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                {category.count}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Posts */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Popular Posts
        </h3>
        <div className="space-y-4">
          {popularPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="block group"
            >
              <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
                {post.title}
              </h4>
              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1 space-x-2">
                <span>{new Date(post.date).toLocaleDateString()}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Popular Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog/tag/${tag.toLowerCase()}`}
              className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-1 rounded-full text-sm transition-colors duration-200"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white">
        <h3 className="text-lg font-semibold mb-2">
          Stay Updated
        </h3>
        <p className="text-sm mb-4 opacity-90">
          Get the latest programming tutorials and tips delivered to your inbox.
        </p>
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 text-gray-900 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-white/20"
          />
          <button className="w-full bg-white text-blue-600 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  )
}
