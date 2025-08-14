export const metadata = {
  title: 'Code Playground - Code Mentor',
  description: 'Interactive code editor to practice and test your programming skills online.',
}

export default function PlaygroundLayout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {children}
    </div>
  )
}
