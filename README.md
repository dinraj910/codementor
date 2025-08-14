# Code Mentor

A modern, responsive website for learning programming from basics to advanced concepts. Built with Next.js, JavaScript, and Tailwind CSS.

## Features

### 🏠 Home Page
- Modern hero section with compelling tagline
- Search functionality to find tutorials quickly
- Featured programming languages with attractive icons
- "Why Choose Us" section with benefit cards
- Light/Dark theme toggle

### 📚 Courses / Tutorials
- **Programming Basics**: Variables, loops, functions, conditional statements, OOP concepts
- **Programming Languages**: Python, JavaScript, Java, C++ courses from Beginner → Intermediate → Advanced
- **Algorithms & Data Structures**: Interactive lessons with visualizations
- Structured curriculum with clear learning paths

### 🔬 Algorithm Visualization
- Interactive visualizations for sorting algorithms (Bubble Sort, Quick Sort, Merge Sort)
- Searching algorithms (Linear, Binary Search)
- Tree traversals and graph algorithms
- Step-by-step animations with speed controls

### 💻 Code Playground
- Interactive code editor supporting multiple languages
- Real-time code execution and output
- Support for JavaScript, Python, and Java
- Clean, Monaco Editor-like interface

### 🧩 Quizzes & Challenges
- Multiple-choice quizzes for each programming topic
- Categorized by difficulty level (Beginner, Intermediate, Advanced)
- Timed quizzes with instant feedback
- Progress tracking

### 📖 Blog / Articles
- Programming news, tips, and tutorials
- Project ideas and best practices
- Categorized content with search functionality
- Popular posts and tags sidebar

### 🎨 UI/UX
- Fully responsive design (mobile, tablet, desktop)
- Clean navigation menu
- White theme with dark mode toggle
- Modern typography and consistent spacing
- Smooth animations and transitions

## Tech Stack

- **Framework**: Next.js 14 with JavaScript
- **Styling**: Tailwind CSS
- **Font**: Inter (Google Fonts)
- **Icons**: Heroicons (SVG)
- **Theme**: Light/Dark mode with system preference detection

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CodeMentor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
CodeMentor/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── algorithms/         # Algorithm visualization pages
│   │   ├── blog/              # Blog pages
│   │   ├── courses/           # Course pages
│   │   ├── playground/        # Code playground
│   │   ├── quizzes/           # Quiz pages
│   │   ├── globals.css        # Global styles
│   │   ├── layout.js          # Root layout
│   │   └── page.js            # Home page
│   ├── components/            # Reusable components
│   │   ├── AlgorithmCategories.js
│   │   ├── AlgorithmVisualizer.js
│   │   ├── BlogGrid.js
│   │   ├── BlogSidebar.js
│   │   ├── CodeEditor.js
│   │   ├── CourseCategories.js
│   │   ├── CourseGrid.js
│   │   ├── FeaturedLanguages.js
│   │   ├── HeroSection.js
│   │   ├── Navbar.js
│   │   ├── QuizCategories.js
│   │   ├── QuizList.js
│   │   ├── SearchSection.js
│   │   └── WhyChooseUs.js
│   └── contexts/              # React contexts
│       └── ThemeContext.js    # Theme management
├── public/                    # Static assets
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── next.config.js            # Next.js configuration
└── package.json              # Dependencies and scripts
```

## Features in Detail

### Theme Management
- System preference detection
- Manual toggle between light and dark modes
- Persistent theme storage in localStorage
- Smooth transitions between themes

### Algorithm Visualizations
- Bubble Sort with step-by-step animation
- Customizable animation speed
- Visual highlighting of compared elements
- Time and space complexity information

### Code Playground
- Multi-language support (JavaScript, Python, Java)
- Syntax highlighting
- Real-time code execution (JavaScript)
- Output panel with error handling

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (default), tablet (768px+), desktop (1024px+)
- Flexible grid layouts
- Touch-friendly interface

## SEO Optimization

- Semantic HTML structure
- Meta tags for all pages
- Open Graph tags
- Structured data markup
- Optimized images with alt text

## Development Guidelines

### Code Style
- Use functional components with hooks
- Follow Next.js file-based routing
- Implement proper error boundaries
- Use TypeScript-style prop validation

### Performance
- Lazy loading for heavy components
- Image optimization with Next.js Image component
- Code splitting at route level
- Minimize bundle size

## Deployment

This project is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Railway

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.
