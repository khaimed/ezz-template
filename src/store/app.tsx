import { createSignal, createContext, useContext, ParentProps } from 'solid-js'

interface AppContextValue {
  darkMode: () => boolean
  toggleDarkMode: () => void
  cartCount: () => number
  addToCart: () => void
}

const AppContext = createContext<AppContextValue>()

export function AppProvider(props: ParentProps) {
  const [darkMode, setDarkMode] = createSignal(false)
  const [cartCount, setCartCount] = createSignal(3)

  const toggleDarkMode = () => {
    setDarkMode(v => !v)
    document.documentElement.classList.toggle('dark')
  }

  const addToCart = () => setCartCount(v => v + 1)

  return (
    <AppContext.Provider value={{ darkMode, toggleDarkMode, cartCount, addToCart }}>
      {props.children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export const COURSES = [
  {
    id: 1,
    title: 'Advanced Data Structures & Algorithms',
    category: 'Computer Science',
    instructor: 'Dr. Sarah Ahmed',
    rating: 4.9,
    students: 3420,
    price: 129.99,
    duration: '48 hours',
    level: 'Advanced',
    progress: 65,
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=220&fit=crop',
    description: 'Master advanced data structures and algorithmic techniques used in competitive programming and system design.',
  },
  {
    id: 2,
    title: 'Quantum Mechanics I: Foundations',
    category: 'Physics',
    instructor: 'Prof. Omar Benali',
    rating: 4.8,
    students: 1820,
    price: 149.99,
    duration: '36 hours',
    level: 'Intermediate',
    progress: 30,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=220&fit=crop',
    description: 'Explore the mathematical framework of quantum mechanics, from wave functions to Schrödinger equation.',
  },
  {
    id: 3,
    title: 'Modernist Literature & Critical Theory',
    category: 'Literature',
    instructor: 'Dr. Fatima Zahra',
    rating: 4.7,
    students: 2150,
    price: 89.99,
    duration: '24 hours',
    level: 'Beginner',
    progress: 80,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=220&fit=crop',
    description: 'A deep dive into modernist works, analyzing Woolf, Joyce, and Kafka through contemporary critical lenses.',
  },
  {
    id: 4,
    title: 'Advanced Calculus II: Multivariate Dynamics',
    category: 'Mathematics',
    instructor: 'Prof. Khalid Mansouri',
    rating: 4.8,
    students: 12450,
    price: 149.99,
    duration: '52 hours',
    level: 'Advanced',
    progress: 45,
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=220&fit=crop',
    description: 'Comprehensive study of multivariable calculus, vector fields, and differential equations.',
  },
  {
    id: 5,
    title: 'Organic Chemistry: Reaction Mechanisms',
    category: 'Chemistry',
    instructor: 'Dr. Layla Hassan',
    rating: 4.6,
    students: 5340,
    price: 119.99,
    duration: '40 hours',
    level: 'Intermediate',
    progress: 20,
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=220&fit=crop',
    description: 'Understand organic reaction mechanisms and learn to predict products of complex chemical reactions.',
  },
  {
    id: 6,
    title: 'World History: 20th Century Geopolitics',
    category: 'History',
    instructor: 'Prof. Youssef Alami',
    rating: 4.9,
    students: 8920,
    price: 79.99,
    duration: '32 hours',
    level: 'Beginner',
    progress: 0,
    image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400&h=220&fit=crop',
    description: 'Analyze the major geopolitical shifts of the 20th century and their impact on the modern world.',
  },
]

export const STATS = [
  { label: 'Students Enrolled', value: '2,500+', icon: 'school', color: '#006a6a' },
  { label: 'Expert Instructors', value: '150', icon: 'person_raised_hand', color: '#00355f' },
  { label: 'Courses Available', value: '300+', icon: 'menu_book', color: '#443000' },
  { label: 'Success Rate', value: '98%', icon: 'verified', color: '#006a6a' },
]
