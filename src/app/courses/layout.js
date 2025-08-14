export const metadata = {
  title: 'Programming Courses - Code Mentor',
  description: 'Explore our comprehensive programming courses from beginner to advanced levels. Learn Python, JavaScript, Java, C++ and more.',
}

export default function CoursesLayout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {children}
    </div>
  )
}
