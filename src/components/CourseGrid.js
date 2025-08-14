import Link from 'next/link'

export default function CourseGrid() {
  const courses = [
    // Programming Basics
    {
      id: 'programming-basics',
      title: 'Programming Fundamentals',
      description: 'Learn the core concepts of programming including variables, functions, loops, and conditional statements.',
      level: 'Beginner',
      duration: '4 weeks',
      lessons: 20,
      category: 'basics',
      icon: '🎯',
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'oop-concepts',
      title: 'Object-Oriented Programming',
      description: 'Master OOP principles including classes, objects, inheritance, polymorphism, and encapsulation.',
      level: 'Intermediate',
      duration: '3 weeks',
      lessons: 15,
      category: 'basics',
      icon: '🏗️',
      color: 'from-blue-400 to-blue-600'
    },
    
    // Programming Languages
    {
      id: 'python-complete',
      title: 'Complete Python Course',
      description: 'From Python basics to advanced topics including web development and data science.',
      level: 'Beginner to Advanced',
      duration: '12 weeks',
      lessons: 80,
      category: 'languages',
      icon: '🐍',
      color: 'from-yellow-400 to-green-500'
    },
    {
      id: 'javascript-mastery',
      title: 'JavaScript Mastery',
      description: 'Complete JavaScript course covering ES6+, DOM manipulation, async programming, and modern frameworks.',
      level: 'Beginner to Advanced',
      duration: '10 weeks',
      lessons: 65,
      category: 'languages',
      icon: '🟨',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      id: 'java-programming',
      title: 'Java Programming',
      description: 'Learn Java from scratch including OOP, collections, multithreading, and enterprise development.',
      level: 'Beginner to Advanced',
      duration: '14 weeks',
      lessons: 90,
      category: 'languages',
      icon: '☕',
      color: 'from-red-400 to-orange-600'
    },
    {
      id: 'cpp-programming',
      title: 'C++ Programming',
      description: 'Master C++ for system programming, game development, and competitive programming.',
      level: 'Intermediate to Advanced',
      duration: '12 weeks',
      lessons: 75,
      category: 'languages',
      icon: '⚡',
      color: 'from-purple-400 to-blue-600'
    },
    
    // Algorithms & Data Structures
    {
      id: 'data-structures',
      title: 'Data Structures',
      description: 'Learn arrays, linked lists, stacks, queues, trees, graphs, and hash tables with implementations.',
      level: 'Intermediate',
      duration: '8 weeks',
      lessons: 45,
      category: 'algorithms',
      icon: '📊',
      color: 'from-indigo-400 to-purple-600'
    },
    {
      id: 'algorithms',
      title: 'Algorithm Design & Analysis',
      description: 'Master sorting, searching, dynamic programming, greedy algorithms, and complexity analysis.',
      level: 'Intermediate to Advanced',
      duration: '10 weeks',
      lessons: 60,
      category: 'algorithms',
      icon: '🧮',
      color: 'from-pink-400 to-red-600'
    },
    
    // Web Development
    {
      id: 'react-development',
      title: 'React Development',
      description: 'Build modern web applications with React, including hooks, context, routing, and state management.',
      level: 'Intermediate',
      duration: '8 weeks',
      lessons: 50,
      category: 'web',
      icon: '⚛️',
      color: 'from-cyan-400 to-blue-600'
    },
    {
      id: 'fullstack-web',
      title: 'Full-Stack Web Development',
      description: 'Complete web development course covering frontend, backend, databases, and deployment.',
      level: 'Intermediate to Advanced',
      duration: '16 weeks',
      lessons: 100,
      category: 'web',
      icon: '🌐',
      color: 'from-teal-400 to-green-600'
    }
  ]

  const getLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300'
      case 'intermediate': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300'
      case 'advanced': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300'
      default: return 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300'
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <div key={course.id} className="group">
          <Link href={`/courses/${course.id}`}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700">
              {/* Course Header */}
              <div className={`h-32 bg-gradient-to-br ${course.color} rounded-t-lg flex items-center justify-center`}>
                <span className="text-5xl filter drop-shadow-lg">{course.icon}</span>
              </div>
              
              {/* Course Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                  {course.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                  {course.description}
                </p>
                
                {/* Course Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {course.lessons} lessons
                  </div>
                </div>
                
                {/* Course Footer */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                    Start Learning
                    <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  )
}
