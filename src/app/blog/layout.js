export const metadata = {
  title: 'Programming Blog - Code Mentor',
  description: 'Stay updated with latest programming trends, tutorials, tips, and project ideas.',
}

export default function BlogLayout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {children}
    </div>
  )
}
