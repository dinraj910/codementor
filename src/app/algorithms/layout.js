export const metadata = {
  title: 'Algorithm Visualizations - Code Mentor',
  description: 'Interactive algorithm visualizations for sorting, searching, tree traversals, and graph algorithms.',
}

export default function AlgorithmsLayout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {children}
    </div>
  )
}
