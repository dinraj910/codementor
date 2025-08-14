import CodeEditor from '@/components/CodeEditor'

export default function PlaygroundPage() {
  return (
    <div className="h-screen flex flex-col">
      <div className="px-4 py-6 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Code Playground
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Write, test, and experiment with code in multiple programming languages
          </p>
        </div>
      </div>
      
      <div className="flex-1">
        <CodeEditor />
      </div>
    </div>
  )
}
