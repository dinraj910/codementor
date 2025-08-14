import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import { ThemeProvider } from '@/contexts/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Code Mentor - Learn Programming from Basics to Advanced',
  description: 'Master programming concepts with interactive tutorials, algorithm visualizations, and hands-on coding challenges. Learn Python, JavaScript, C++, Java and more.',
  keywords: 'programming, coding, tutorials, algorithms, data structures, learn to code',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
            <Navbar />
            <main>{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
