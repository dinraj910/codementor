import CourseCategories from '@/components/CourseCategories'
import CourseGrid from '@/components/CourseGrid'

export default function CoursesPage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Programming Courses
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300 sm:mt-4">
            Master programming with our structured learning paths from beginner to expert level
          </p>
        </div>

        <CourseCategories />
        <CourseGrid />
      </div>
    </div>
  )
}
