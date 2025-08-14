'use client'

import { useState, useEffect, useRef } from 'react'

const languages = {
  javascript: {
    name: 'JavaScript',
    defaultCode: `// Welcome to Code Mentor Playground! 🚀
// Write your JavaScript code here

function greet(name) {
    return \`Hello, \${name}! 👋\`;
}

console.log(greet("Code Mentor"));

// Try some array operations
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Original numbers:", numbers);
console.log("Doubled numbers:", doubled);

// Calculate factorial recursively
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log("Factorial of 5:", factorial(5));

// Working with objects
const student = {
    name: "Alice",
    age: 20,
    courses: ["JavaScript", "React", "Node.js"]
};
console.log("Student:", student);

// Array methods demonstration
const fruits = ["apple", "banana", "cherry"];
const uppercaseFruits = fruits.map(fruit => fruit.toUpperCase());
console.log("Uppercase fruits:", uppercaseFruits);

// Filter even numbers
const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = allNumbers.filter(n => n % 2 === 0);
console.log("Even numbers:", evenNumbers);`,
    icon: '🟨'
  },
  python: {
    name: 'Python',
    defaultCode: `# Welcome to Code Mentor Playground! 🚀
# Write your Python code here

def greet(name):
    return f"Hello, {name}! 👋"

print(greet("Code Mentor"))

# Try some list operations
numbers = [1, 2, 3, 4, 5]
doubled = [n * 2 for n in numbers]
print("Original numbers:", numbers)
print("Doubled numbers:", doubled)

# Calculate factorial recursively
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print("Factorial of 5:", factorial(5))

# Working with dictionaries
student = {
    "name": "Alice",
    "age": 20,
    "courses": ["Python", "Django", "FastAPI"]
}
print("Student:", student)

# List comprehensions
fruits = ["apple", "banana", "cherry"]
uppercase_fruits = [fruit.upper() for fruit in fruits]
print("Uppercase fruits:", uppercase_fruits)

# Filter even numbers
all_numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
even_numbers = [n for n in all_numbers if n % 2 == 0]
print("Even numbers:", even_numbers)

# Working with functions and classes
class Calculator:
    def add(self, a, b):
        return a + b
    
    def multiply(self, a, b):
        return a * b

calc = Calculator()
print("2 + 3 =", calc.add(2, 3))
print("4 * 5 =", calc.multiply(4, 5))`,
    icon: '🐍'
  },
  java: {
    name: 'Java',
    defaultCode: `// Welcome to Code Mentor Playground! 🚀
// Write your Java code here

import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(greet("Code Mentor"));
        
        // Array operations
        int[] numbers = {1, 2, 3, 4, 5};
        System.out.print("Original numbers: ");
        printArray(numbers);
        
        // Double the numbers
        int[] doubled = new int[numbers.length];
        for (int i = 0; i < numbers.length; i++) {
            doubled[i] = numbers[i] * 2;
        }
        System.out.print("Doubled numbers: ");
        printArray(doubled);
        
        // Calculate factorial
        System.out.println("Factorial of 5: " + factorial(5));
        
        // Working with ArrayList
        ArrayList<String> fruits = new ArrayList<>();
        fruits.add("apple");
        fruits.add("banana");
        fruits.add("cherry");
        System.out.println("Fruits: " + fruits);
        
        // Working with objects
        Student student = new Student("Alice", 20);
        student.addCourse("Java");
        student.addCourse("Spring Boot");
        System.out.println("Student: " + student.getName() + ", Age: " + student.getAge());
        System.out.println("Courses: " + student.getCourses());
    }
    
    public static String greet(String name) {
        return "Hello, " + name + "! 👋";
    }
    
    public static void printArray(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) System.out.print(", ");
        }
        System.out.println();
    }
    
    public static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
}

class Student {
    private String name;
    private int age;
    private ArrayList<String> courses;
    
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
        this.courses = new ArrayList<>();
    }
    
    public void addCourse(String course) {
        courses.add(course);
    }
    
    public String getName() { return name; }
    public int getAge() { return age; }
    public ArrayList<String> getCourses() { return courses; }
}`,
    icon: '☕'
  }
}

export default function CodeEditor() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [fontSize, setFontSize] = useState(14)
  const [theme, setTheme] = useState('dark')
  const textareaRef = useRef(null)

  useEffect(() => {
    setCode(languages[language].defaultCode)
  }, [language])

  const runCode = async () => {
    setIsRunning(true)
    setOutput('🏃‍♂️ Running code...')
    
    try {
      // Simulate code execution delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (language === 'javascript') {
        // Enhanced JavaScript execution
        let result = ''
        const logs = []
        
        // Create a safe console.log replacement
        const mockConsole = {
          log: (...args) => {
            logs.push(args.map(arg => {
              if (typeof arg === 'object') {
                return JSON.stringify(arg, null, 2)
              }
              return String(arg)
            }).join(' '))
          }
        }
        
        try {
          // Create a function with the user code
          const userFunction = new Function('console', code)
          userFunction(mockConsole)
          
          result = logs.join('\n') || '✅ Code executed successfully (no output)'
        } catch (error) {
          result = `❌ Error: ${error.message}`
        }
        
        setOutput(result)
      } else {
        // For other languages, show enhanced sample output
        const sampleOutputs = {
          python: `Hello, Code Mentor! 👋
Original numbers: [1, 2, 3, 4, 5]
Doubled numbers: [2, 4, 6, 8, 10]
Factorial of 5: 120
Student: {'name': 'Alice', 'age': 20, 'courses': ['Python', 'Django', 'FastAPI']}
Uppercase fruits: ['APPLE', 'BANANA', 'CHERRY']
Even numbers: [2, 4, 6, 8, 10]
2 + 3 = 5
4 * 5 = 20

✅ Python code executed successfully!`,
          java: `Hello, Code Mentor! 👋
Original numbers: 1, 2, 3, 4, 5
Doubled numbers: 2, 4, 6, 8, 10
Factorial of 5: 120
Fruits: [apple, banana, cherry]
Student: Alice, Age: 20
Courses: [Java, Spring Boot]

✅ Java code compiled and executed successfully!`
        }
        
        setOutput(sampleOutputs[language] + '\n\n💡 Note: This is a demo playground. In production, code would be executed securely on the server.')
      }
    } catch (error) {
      setOutput(`❌ Error: ${error.message}`)
    } finally {
      setIsRunning(false)
    }
  }

  const resetCode = () => {
    setCode(languages[language].defaultCode)
    setOutput('')
  }

  const downloadCode = () => {
    const extensions = { javascript: 'js', python: 'py', java: 'java' }
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `code.${extensions[language]}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      alert('Code copied to clipboard! 📋')
    } catch (err) {
      alert('Failed to copy code')
    }
  }

  const formatCode = () => {
    // Simple JavaScript formatting
    if (language === 'javascript') {
      const formatted = code
        .split('\n')
        .map(line => line.trim())
        .join('\n')
        .replace(/;/g, ';\n')
        .replace(/{/g, '{\n')
        .replace(/}/g, '\n}')
      setCode(formatted)
    }
  }

  const insertSnippet = (snippet) => {
    const textarea = textareaRef.current
    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const newCode = code.substring(0, start) + snippet + code.substring(end)
    setCode(newCode)
  }

  const snippets = {
    javascript: [
      { name: 'Function', code: '\nfunction myFunction() {\n    // Your code here\n}\n' },
      { name: 'Array Map', code: '\nconst result = array.map(item => {\n    return item;\n});\n' },
      { name: 'For Loop', code: '\nfor (let i = 0; i < array.length; i++) {\n    console.log(array[i]);\n}\n' },
      { name: 'If Statement', code: '\nif (condition) {\n    // Your code here\n}\n' }
    ],
    python: [
      { name: 'Function', code: '\ndef my_function():\n    # Your code here\n    pass\n' },
      { name: 'List Comprehension', code: '\nresult = [item for item in list if condition]\n' },
      { name: 'For Loop', code: '\nfor item in items:\n    print(item)\n' },
      { name: 'If Statement', code: '\nif condition:\n    # Your code here\n    pass\n' }
    ],
    java: [
      { name: 'Method', code: '\npublic static void myMethod() {\n    // Your code here\n}\n' },
      { name: 'For Loop', code: '\nfor (int i = 0; i < array.length; i++) {\n    System.out.println(array[i]);\n}\n' },
      { name: 'If Statement', code: '\nif (condition) {\n    // Your code here\n}\n' },
      { name: 'Class', code: '\npublic class MyClass {\n    // Your code here\n}\n' }
    ]
  }

  return (
    <div className="h-full flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
      {/* Editor Panel */}
      <div className="flex-1 flex flex-col border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        {/* Enhanced Toolbar */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">{languages[language].icon}</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(languages).map(([key, lang]) => (
                  <option key={key} value={key}>{lang.name}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600 dark:text-gray-400">Size:</label>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs"
              >
                <option value={12}>12px</option>
                <option value={14}>14px</option>
                <option value={16}>16px</option>
                <option value={18}>18px</option>
              </select>
            </div>

            <div className="flex gap-1">
              <button
                onClick={resetCode}
                className="px-3 py-1 text-sm bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors duration-200"
                title="Reset Code"
              >
                🔄
              </button>
              <button
                onClick={copyCode}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                title="Copy Code"
              >
                📋
              </button>
              <button
                onClick={downloadCode}
                className="px-3 py-1 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-200"
                title="Download Code"
              >
                💾
              </button>
              {language === 'javascript' && (
                <button
                  onClick={formatCode}
                  className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200"
                  title="Format Code"
                >
                  ✨
                </button>
              )}
            </div>
          </div>

          <button
            onClick={runCode}
            disabled={isRunning}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center gap-2 font-medium"
          >
            {isRunning ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Running
              </>
            ) : (
              <>
                ▶️ Run Code
              </>
            )}
          </button>
        </div>

        {/* Code Snippets */}
        <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 dark:text-gray-400">Quick Insert:</span>
            {snippets[language]?.map((snippet, index) => (
              <button
                key={index}
                onClick={() => insertSnippet(snippet.code)}
                className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
              >
                {snippet.name}
              </button>
            ))}
          </div>
        </div>

        {/* Code Editor */}
        <div className="flex-1 p-4 bg-gray-900 relative">
          {/* Line numbers */}
          <div className="absolute left-4 top-4 text-gray-500 text-sm font-mono leading-6 select-none">
            {code.split('\n').map((_, index) => (
              <div key={index} className="text-right pr-2" style={{ fontSize: `${fontSize}px` }}>
                {index + 1}
              </div>
            ))}
          </div>
          
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full bg-transparent text-green-400 font-mono resize-none focus:outline-none leading-6 pl-12"
            style={{ 
              fontFamily: '"Fira Code", "Consolas", "Monaco", monospace',
              fontSize: `${fontSize}px`
            }}
            placeholder={`Write your ${languages[language].name} code here...`}
            spellCheck={false}
          />
        </div>
      </div>

      {/* Enhanced Output Panel */}
      <div className="w-full lg:w-96 flex flex-col bg-gray-50 dark:bg-gray-800">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white flex items-center gap-2">
              📄 Output
            </h3>
            <button
              onClick={() => setOutput('')}
              className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              Clear
            </button>
          </div>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto">
          <pre className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap font-mono leading-6 min-h-full">
            {output || '👋 Click "Run Code" to see output here...\n\n💡 Tips:\n• Try modifying the code\n• Use console.log() to debug\n• Experiment with different values'}
          </pre>
        </div>
        
        {/* Output Stats */}
        <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Lines: {code.split('\n').length} | Characters: {code.length}
          </div>
        </div>
      </div>
    </div>
  )
}
