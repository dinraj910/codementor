'use client'

import { useState, useEffect } from 'react'

export default function AlgorithmVisualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubble')
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [comparingIndices, setComparingIndices] = useState([])
  const [swappingIndices, setSwappingIndices] = useState([])
  const [sortedIndices, setSortedIndices] = useState([])
  const [steps, setSteps] = useState([])
  const [speed, setSpeed] = useState(500)
  const [customInput, setCustomInput] = useState('64, 34, 25, 12, 22, 11, 90')

  const algorithms = {
    bubble: {
      name: 'Bubble Sort',
      description: 'Repeatedly compares adjacent elements and swaps them if they are in the wrong order.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      icon: '🫧'
    },
    insertion: {
      name: 'Insertion Sort',
      description: 'Builds the sorted array one item at a time by inserting each element in its correct position.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      icon: '📝'
    },
    selection: {
      name: 'Selection Sort',
      description: 'Finds the minimum element and places it at the beginning, then repeats for the remaining elements.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1)',
      icon: '🎯'
    },
    quick: {
      name: 'Quick Sort',
      description: 'Divides the array into partitions around a pivot element and sorts recursively.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n)',
      icon: '⚡'
    },
    merge: {
      name: 'Merge Sort',
      description: 'Divides the array into halves, sorts them separately, and then merges them back together.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      icon: '🔀'
    }
  }

  const generateBubbleSortSteps = (arr) => {
    const steps = []
    const workingArray = [...arr]
    const n = workingArray.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({
          array: [...workingArray],
          comparing: [j, j + 1],
          swapping: [],
          sorted: [],
          message: `Comparing elements at positions ${j} and ${j + 1}: ${workingArray[j]} vs ${workingArray[j + 1]}`
        })

        if (workingArray[j] > workingArray[j + 1]) {
          steps.push({
            array: [...workingArray],
            comparing: [],
            swapping: [j, j + 1],
            sorted: [],
            message: `Swapping ${workingArray[j]} and ${workingArray[j + 1]}`
          })

          // Swap
          const temp = workingArray[j]
          workingArray[j] = workingArray[j + 1]
          workingArray[j + 1] = temp
        }
      }
      steps.push({
        array: [...workingArray],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i + 1 }, (_, idx) => n - 1 - idx),
        message: `Element ${workingArray[n - 1 - i]} is in its correct position`
      })
    }

    steps.push({
      array: [...workingArray],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx),
      message: 'Array is fully sorted! 🎉'
    })

    return steps
  }

  const generateInsertionSortSteps = (arr) => {
    const steps = []
    const workingArray = [...arr]
    const n = workingArray.length

    steps.push({
      array: [...workingArray],
      comparing: [],
      swapping: [],
      sorted: [0],
      message: 'First element is considered sorted'
    })

    for (let i = 1; i < n; i++) {
      const key = workingArray[i]
      let j = i - 1

      steps.push({
        array: [...workingArray],
        comparing: [i],
        swapping: [],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        message: `Inserting element ${key} into the sorted portion`
      })

      while (j >= 0 && workingArray[j] > key) {
        steps.push({
          array: [...workingArray],
          comparing: [j, j + 1],
          swapping: [],
          sorted: [],
          message: `Comparing ${workingArray[j]} with ${key}`
        })

        workingArray[j + 1] = workingArray[j]
        steps.push({
          array: [...workingArray],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [],
          message: `Moving ${workingArray[j]} to the right`
        })
        j--
      }

      workingArray[j + 1] = key
      steps.push({
        array: [...workingArray],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
        message: `Placed ${key} in its correct position`
      })
    }

    steps.push({
      array: [...workingArray],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx),
      message: 'Array is fully sorted! 🎉'
    })

    return steps
  }

  const generateSelectionSortSteps = (arr) => {
    const steps = []
    const workingArray = [...arr]
    const n = workingArray.length

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i

      steps.push({
        array: [...workingArray],
        comparing: [i],
        swapping: [],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        message: `Finding minimum element in unsorted portion starting at index ${i}`
      })

      for (let j = i + 1; j < n; j++) {
        steps.push({
          array: [...workingArray],
          comparing: [minIdx, j],
          swapping: [],
          sorted: Array.from({ length: i }, (_, idx) => idx),
          message: `Comparing current minimum ${workingArray[minIdx]} with ${workingArray[j]}`
        })

        if (workingArray[j] < workingArray[minIdx]) {
          minIdx = j
          steps.push({
            array: [...workingArray],
            comparing: [minIdx],
            swapping: [],
            sorted: Array.from({ length: i }, (_, idx) => idx),
            message: `New minimum found: ${workingArray[minIdx]}`
          })
        }
      }

      if (minIdx !== i) {
        steps.push({
          array: [...workingArray],
          comparing: [],
          swapping: [i, minIdx],
          sorted: Array.from({ length: i }, (_, idx) => idx),
          message: `Swapping ${workingArray[i]} with minimum element ${workingArray[minIdx]}`
        })

        // Swap
        const temp = workingArray[i]
        workingArray[i] = workingArray[minIdx]
        workingArray[minIdx] = temp
      }

      steps.push({
        array: [...workingArray],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
        message: `Element ${workingArray[i]} is now in its correct position`
      })
    }

    steps.push({
      array: [...workingArray],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, idx) => idx),
      message: 'Array is fully sorted! 🎉'
    })

    return steps
  }

  useEffect(() => {
    const generateStepsLocal = (algorithm, arr) => {
      switch (algorithm) {
        case 'bubble':
          return generateBubbleSortSteps(arr)
        case 'insertion':
          return generateInsertionSortSteps(arr)
        case 'selection':
          return generateSelectionSortSteps(arr)
        case 'quick':
          // Simplified quick sort steps
          return [
            {
              array: [...arr],
              comparing: [],
              swapping: [],
              sorted: [],
              message: 'Quick Sort implementation coming soon! For now, showing final result.'
            },
            {
              array: [...arr].sort((a, b) => a - b),
              comparing: [],
              swapping: [],
              sorted: Array.from({ length: arr.length }, (_, idx) => idx),
              message: 'Array sorted using Quick Sort! 🎉'
            }
          ]
        case 'merge':
          // Simplified merge sort steps
          return [
            {
              array: [...arr],
              comparing: [],
              swapping: [],
              sorted: [],
              message: 'Merge Sort implementation coming soon! For now, showing final result.'
            },
            {
              array: [...arr].sort((a, b) => a - b),
              comparing: [],
              swapping: [],
              sorted: Array.from({ length: arr.length }, (_, idx) => idx),
              message: 'Array sorted using Merge Sort! 🎉'
            }
          ]
        default:
          return []
      }
    }
    
    const newSteps = generateStepsLocal(selectedAlgorithm, array)
    setSteps(newSteps)
    setCurrentStep(0)
    setComparingIndices([])
    setSwappingIndices([])
    setSortedIndices([])
  }, [selectedAlgorithm, array])

  useEffect(() => {
    if (steps.length > 0 && currentStep < steps.length) {
      const step = steps[currentStep]
      setComparingIndices(step.comparing || [])
      setSwappingIndices(step.swapping || [])
      setSortedIndices(step.sorted || [])
    }
  }, [currentStep, steps])

  useEffect(() => {
    let intervalId
    if (isPlaying && currentStep < steps.length - 1) {
      intervalId = setInterval(() => {
        setCurrentStep(prev => prev + 1)
      }, speed)
    } else if (currentStep >= steps.length - 1) {
      setIsPlaying(false)
    }
    return () => clearInterval(intervalId)
  }, [isPlaying, currentStep, steps.length, speed])

  const play = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0)
    }
    setIsPlaying(true)
  }

  const pause = () => {
    setIsPlaying(false)
  }

  const reset = () => {
    setIsPlaying(false)
    setCurrentStep(0)
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const generateRandomArray = () => {
    const newArray = Array.from({ length: 8 }, () => Math.floor(Math.random() * 100) + 1)
    setArray(newArray)
    setCustomInput(newArray.join(', '))
  }

  const handleCustomInput = () => {
    try {
      const newArray = customInput.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num))
      if (newArray.length > 0) {
        setArray(newArray.slice(0, 15)) // Limit to 15 elements
      }
    } catch (error) {
      alert('Please enter valid numbers separated by commas')
    }
  }

  const getBarColor = (index) => {
    if (sortedIndices.includes(index)) {
      return 'bg-green-500'
    } else if (swappingIndices.includes(index)) {
      return 'bg-red-500'
    } else if (comparingIndices.includes(index)) {
      return 'bg-yellow-500'
    } else {
      return 'bg-blue-500'
    }
  }

  const maxValue = Math.max(...array)

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          🔍 Algorithm Visualizer
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Watch sorting algorithms in action with step-by-step visualization
        </p>
      </div>

      {/* Algorithm Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Choose Algorithm:
        </label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {Object.entries(algorithms).map(([key, algo]) => (
            <button
              key={key}
              onClick={() => setSelectedAlgorithm(key)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                selectedAlgorithm === key
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-700 dark:text-gray-300'
              }`}
            >
              <div className="text-lg mb-1">{algo.icon}</div>
              <div className="text-xs font-medium">{algo.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Algorithm Info */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          {algorithms[selectedAlgorithm].icon} {algorithms[selectedAlgorithm].name}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-3">
          {algorithms[selectedAlgorithm].description}
        </p>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Time Complexity:</span>
            <span className="ml-2 px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded text-xs font-mono">
              {algorithms[selectedAlgorithm].timeComplexity}
            </span>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Space Complexity:</span>
            <span className="ml-2 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded text-xs font-mono">
              {algorithms[selectedAlgorithm].spaceComplexity}
            </span>
          </div>
        </div>
      </div>

      {/* Array Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Custom Array (comma-separated):
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., 64, 34, 25, 12, 22, 11, 90"
          />
          <button
            onClick={handleCustomInput}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            Apply
          </button>
          <button
            onClick={generateRandomArray}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            🎲 Random
          </button>
        </div>
      </div>

      {/* Visualization */}
      <div className="mb-6">
        <div className="flex items-end justify-center h-64 bg-gray-50 dark:bg-gray-700 rounded-lg p-4 overflow-x-auto">
          {steps.length > 0 && steps[currentStep] && steps[currentStep].array.map((value, index) => (
            <div
              key={index}
              className={`mx-1 transition-all duration-300 ${getBarColor(index)} rounded-t-md min-w-[30px] flex items-end justify-center relative`}
              style={{
                height: `${(value / maxValue) * 200}px`,
                minHeight: '20px'
              }}
            >
              <span className="text-white text-xs font-bold mb-1">{value}</span>
            </div>
          ))}
        </div>
        
        {/* Legend */}
        <div className="flex justify-center mt-4 gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Unsorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Sorted</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mb-6">
        <div className="flex items-center justify-center gap-2 mb-4">
          <button
            onClick={reset}
            className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            title="Reset"
          >
            ⏮️
          </button>
          <button
            onClick={previousStep}
            disabled={currentStep === 0}
            className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Previous Step"
          >
            ⏪
          </button>
          <button
            onClick={isPlaying ? pause : play}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            {isPlaying ? '⏸️ Pause' : '▶️ Play'}
          </button>
          <button
            onClick={nextStep}
            disabled={currentStep >= steps.length - 1}
            className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Next Step"
          >
            ⏩
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 mb-4">
          <label className="text-sm text-gray-600 dark:text-gray-400">Speed:</label>
          <input
            type="range"
            min="100"
            max="1000"
            step="100"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="w-32"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400 min-w-[60px]">
            {speed}ms
          </span>
        </div>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          Step {currentStep + 1} of {steps.length}
        </div>
      </div>

      {/* Current Step Message */}
      {steps.length > 0 && steps[currentStep] && (
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-blue-800 dark:text-blue-200 text-center font-medium">
            {steps[currentStep].message}
          </p>
        </div>
      )}
    </div>
  )
}
