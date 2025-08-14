export const metadata = {
  title: 'Search Results - Code Mentor',
  description: 'Find programming tutorials, courses, and resources.',
}

export default function SearchLayout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {children}
    </div>
  )
}
