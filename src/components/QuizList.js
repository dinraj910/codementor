import Link from 'next/link'

export default function QuizList() {
  const quizzes = [
    {
      id: 'js-basics',
      title: 'JavaScript Basics',
      description: 'Test your knowledge of JavaScript fundamentals including variables, functions, and control structures.',
      questions: 15,
      difficulty: 'Beginner',
      timeLimit: '20 minutes',
      category: 'javascript',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 'python-fundamentals',
      title: 'Python Fundamentals',
      description: 'Cover Python basics: data types, loops, functions, and basic object-oriented concepts.',
      questions: 20,
      difficulty: 'Beginner',
      timeLimit: '25 minutes',
      category: 'python',
      color: 'from-green-400 to-blue-500'
    },
    {
      id: 'data-structures-quiz',
      title: 'Data Structures Quiz',
      description: 'Arrays, linked lists, stacks, queues, trees, and graphs - test your understanding.',
      questions: 25,
      difficulty: 'Intermediate',
      timeLimit: '30 minutes',
      category: 'datastructures',
      color: 'from-purple-400 to-pink-500'
    },
    {
      id: 'algorithms-basics',
      title: 'Algorithm Fundamentals',
      description: 'Sorting, searching, and basic algorithm design principles.',
      questions: 18,
      difficulty: 'Intermediate',
      timeLimit: '25 minutes',
      category: 'algorithms',
      color: 'from-blue-400 to-indigo-600'
    },
    {
      id: 'oop-concepts',
      title: 'Object-Oriented Programming',
      description: 'Classes, objects, inheritance, polymorphism, and encapsulation concepts.',
      questions: 22,
      difficulty: 'Intermediate',
      timeLimit: '30 minutes',
      category: 'oop',
      color: 'from-red-400 to-pink-600'
    },
    {
      id: 'advanced-js',
      title: 'Advanced JavaScript',
      description: 'Closures, prototypes, async programming, and ES6+ features.',
      questions: 20,
      difficulty: 'Advanced',
      timeLimit: '35 minutes',
      category: 'javascript',
      color: 'from-indigo-400 to-purple-600'
    }
  ]

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300'
      case 'intermediate': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300'
      case 'advanced': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
        Available Quizzes
      </h2>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="group">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
              {/* Quiz Header */}
              <div className={`h-24 bg-gradient-to-br ${quiz.color} rounded-t-lg flex items-center justify-center`}>
                <div className="text-white text-center">
                  <div className="text-2xl font-bold">{quiz.questions}</div>
                  <div className="text-sm opacity-90">Questions</div>
                </div>
              </div>
              
              {/* Quiz Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
                    {quiz.difficulty}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ⏱️ {quiz.timeLimit}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {quiz.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {quiz.description}
                </p>
                
                {/* Quiz Stats */}
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {quiz.questions} questions
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {quiz.timeLimit}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Link
                    href={`/quizzes/${quiz.id}`}
                    className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                  >
                    Take Quiz
                  </Link>
                  <button className="px-4 py-2 text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200 text-sm">
                    Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-12">
        <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-gray-700 hover:bg-blue-200 dark:hover:bg-gray-600 transition-colors duration-200">
          Load More Quizzes
          <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </div>
  )
}
