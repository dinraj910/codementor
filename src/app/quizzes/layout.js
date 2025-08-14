export const metadata = {
  title: 'Programming Quizzes - Code Mentor',
  description: 'Test your programming knowledge with interactive quizzes and coding challenges.',
}

export default function QuizzesLayout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {children}
    </div>
  )
}
