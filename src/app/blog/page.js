import BlogGrid from '@/components/BlogGrid'
import BlogSidebar from '@/components/BlogSidebar'

export default function BlogPage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Programming Blog
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300 sm:mt-4">
            Stay updated with the latest programming trends, tutorials, tips, and project ideas
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <BlogGrid />
          </div>
          <div className="mt-12 lg:mt-0">
            <BlogSidebar />
          </div>
        </div>
      </div>
    </div>
  )
}
