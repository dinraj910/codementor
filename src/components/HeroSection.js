import Link from 'next/link'
import Image from 'next/image'
import ImageWithFallback from './ImageWithFallback'

export default function HeroSection() {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-600/10 dark:from-blue-600/5 dark:to-purple-800/5"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              {/* Main heading with enhanced animation */}
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl animate-fade-in-up">
                <span className="block xl:inline">Master Programming with</span>{' '}
                <span className="block text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text xl:inline">
                  Code Mentor
                </span>
              </h1>
              
              {/* Enhanced description */}
              <p className="mt-3 text-base text-gray-600 dark:text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0 animate-fade-in-up animation-delay-200">
                🚀 Learn programming from basics to advanced concepts with interactive tutorials, 
                algorithm visualizations, and hands-on coding challenges. Master Python, JavaScript, C++, Java and more.
              </p>
              
              {/* Feature highlights */}
              <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4 animate-fade-in-up animation-delay-400">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  500+ Interactive Lessons
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Real-time Code Editor
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Algorithm Visualization
                </div>
              </div>
              
              {/* Enhanced CTA buttons */}
              <div className="mt-8 sm:mt-8 sm:flex sm:justify-center lg:justify-start animate-fade-in-up animation-delay-600">
                <div className="rounded-md shadow-lg transform transition-transform hover:scale-105">
                  <Link
                    href="/courses"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 md:py-4 md:text-lg md:px-10 transition-all duration-300 shadow-lg"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Start Learning
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    href="/playground"
                    className="w-full flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-base font-medium rounded-md text-blue-700 dark:text-blue-400 bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 md:py-4 md:text-lg md:px-10 transition-all duration-300 transform hover:scale-105"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Try Playground
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      
      {/* Enhanced Hero Image */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <div className="h-56 w-full sm:h-72 md:h-96 lg:w-full lg:h-full relative overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            alt="Programming and coding workspace"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 to-purple-600/80 dark:from-blue-800/80 dark:to-purple-800/80"></div>
          
          {/* Floating code elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white z-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <div className="text-4xl mb-4">👨‍💻</div>
                <h3 className="text-xl font-bold mb-2">Interactive Code Learning</h3>
                <p className="text-sm opacity-90">Practice with real code examples</p>
              </div>
            </div>
          </div>
          
          {/* Floating animation elements */}
          <div className="absolute top-20 left-10 animate-float">
            <div className="bg-yellow-400 rounded-lg p-3 shadow-lg">
              <span className="text-black font-mono text-sm">console.log(&apos;Hello!&apos;);</span>
            </div>
          </div>
          
          <div className="absolute bottom-20 left-16 animate-float-delayed">
            <div className="bg-green-400 rounded-lg p-3 shadow-lg">
              <span className="text-black font-mono text-sm">function learn() {}</span>
            </div>
          </div>
          
          <div className="absolute top-32 right-10 animate-bounce-slow">
            <div className="bg-pink-400 rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">🚀</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
