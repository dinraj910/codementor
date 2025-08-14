import AlgorithmCategories from '@/components/AlgorithmCategories'
import AlgorithmVisualizer from '@/components/AlgorithmVisualizer'

export default function AlgorithmsPage() {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Algorithm Visualizations
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300 sm:mt-4">
            🧮 Watch algorithms come to life with interactive visualizations and step-by-step animations
          </p>
        </div>

        <AlgorithmCategories />
        <AlgorithmVisualizer />
      </div>
    </div>
  )
}
