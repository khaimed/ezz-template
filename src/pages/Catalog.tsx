import { createSignal, createMemo, onMount } from 'solid-js'
import { A } from '@solidjs/router'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const CATEGORIES_LIST = ['All', 'Mathematics', 'Computer Science', 'Literature', 'Physics', 'Chemistry', 'History']
const LEVELS_LIST = ['All', 'Beginner', 'Intermediate', 'Advanced']

const ALL_COURSES = [
  { id: 1, title: 'Advanced Data Structures & Algorithms', category: 'Computer Science', level: 'Advanced', rating: '4.9', count: '(3,420)', price: 129.99, img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=192&fit=crop', badgeBg: 'bg-secondary-container', badgeText: 'text-on-secondary-container', desc: 'Master advanced data structures and algorithmic techniques used in competitive programming.' },
  { id: 2, title: 'Quantum Mechanics I: Foundations', category: 'Physics', level: 'Intermediate', rating: '4.8', count: '(1,820)', price: 149.99, img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=192&fit=crop', badgeBg: 'bg-tertiary-container', badgeText: 'text-on-tertiary-container', desc: 'Explore the mathematical framework of quantum mechanics, wave functions and Schrödinger equation.' },
  { id: 3, title: 'Modernist Literature & Critical Theory', category: 'Literature', level: 'Beginner', rating: '4.7', count: '(2,150)', price: 89.99, img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=192&fit=crop', badgeBg: 'bg-primary-container', badgeText: 'text-on-primary-container', desc: 'A deep dive into modernist works, analyzing Woolf, Joyce, and Kafka through critical lenses.' },
  { id: 4, title: 'Advanced Calculus II: Multivariate Dynamics', category: 'Mathematics', level: 'Advanced', rating: '4.8', count: '(12,450)', price: 149.99, img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=192&fit=crop', badgeBg: 'bg-secondary-container', badgeText: 'text-on-secondary-container', desc: 'Comprehensive study of multivariable calculus, vector fields, and differential equations.' },
  { id: 5, title: 'Organic Chemistry: Reaction Mechanisms', category: 'Chemistry', level: 'Intermediate', rating: '4.6', count: '(5,340)', price: 119.99, img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=192&fit=crop', badgeBg: 'bg-tertiary-container', badgeText: 'text-on-tertiary-container', desc: 'Understand organic reaction mechanisms and learn to predict products of complex reactions.' },
  { id: 6, title: 'World History: 20th Century Geopolitics', category: 'History', level: 'Beginner', rating: '4.9', count: '(8,920)', price: 79.99, img: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400&h=192&fit=crop', badgeBg: 'bg-primary-container', badgeText: 'text-on-primary-container', desc: 'Analyze the major geopolitical shifts of the 20th century and their impact on the modern world.' },
  { id: 7, title: 'Linear Algebra & Matrix Theory', category: 'Mathematics', level: 'Intermediate', rating: '4.7', count: '(4,210)', price: 109.99, img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=192&fit=crop&sat=-50', badgeBg: 'bg-secondary-container', badgeText: 'text-on-secondary-container', desc: 'Vector spaces, linear transformations, eigenvalues, and applications in data science and engineering.' },
  { id: 8, title: 'Introduction to Python Programming', category: 'Computer Science', level: 'Beginner', rating: '4.9', count: '(15,670)', price: 69.99, img: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=192&fit=crop', badgeBg: 'bg-secondary-container', badgeText: 'text-on-secondary-container', desc: 'Learn Python from scratch — perfect for absolute beginners entering the world of programming.' },
]

export default function Catalog() {
  const [search, setSearch] = createSignal('')
  const [cat, setCat] = createSignal('All')
  const [level, setLevel] = createSignal('All')
  const [maxPrice, setMaxPrice] = createSignal(200)
  const [sort, setSort] = createSignal('recommended')
  let headerRef!: HTMLElement

  onMount(() => {
    gsap.fromTo(headerRef, { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', delay: 0.15 })
    gsap.fromTo('.catalog-card', { opacity: 0, y: 32 }, {
      opacity: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out',
      scrollTrigger: undefined, delay: 0.3,
    })
  })

  const filtered = createMemo(() => {
    let list = ALL_COURSES.filter(c => {
      const q = search().toLowerCase()
      return (
        (c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)) &&
        (cat() === 'All' || c.category === cat()) &&
        (level() === 'All' || c.level === level()) &&
        c.price <= maxPrice()
      )
    })
    if (sort() === 'rating') list = [...list].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
    else if (sort() === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort() === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    return list
  })

  return (
    <div class="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />

      <div ref={headerRef!} class="w-full bg-surface border-b border-outline-variant py-8 px-margin-desktop max-md:px-margin-mobile max-w-container-max mx-auto">
        <h1 class="font-headline-lg text-headline-lg text-primary">Course Catalog</h1>
        <p class="font-body-md text-body-md text-on-surface-variant mt-1">
          {filtered().length} courses available
        </p>
      </div>

      <div class="flex-1 max-w-container-max mx-auto w-full px-margin-desktop max-md:px-margin-mobile py-8 flex gap-8">
        {/* Sidebar */}
        <aside class="hidden lg:flex flex-col gap-6 w-64 shrink-0">
          <Motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            class="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-6"
          >
            {/* Search */}
            <div class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">search</span>
              <input
                type="text" placeholder="Search courses..."
                value={search()} onInput={e => setSearch(e.currentTarget.value)}
                class="w-full pl-9 pr-3 py-2 bg-surface border border-outline-variant rounded-lg text-body-md font-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
              />
            </div>

            {/* Categories */}
            <div class="space-y-2">
              <h3 class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Category</h3>
              {CATEGORIES_LIST.map(c => (
                <label class="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={cat() === c}
                    onChange={() => setCat(c)}
                    class="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface-container-lowest"
                  />
                  <span class={`font-label-md text-label-md transition-colors group-hover:text-primary ${cat() === c ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
                    {c}
                  </span>
                </label>
              ))}
            </div>

            {/* Level */}
            <div class="space-y-2">
              <h3 class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Difficulty Level</h3>
              {LEVELS_LIST.map(l => (
                <label class="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={level() === l}
                    onChange={() => setLevel(l)}
                    class="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface-container-lowest"
                  />
                  <span class={`font-label-md text-label-md transition-colors group-hover:text-primary ${level() === l ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>
                    {l}
                  </span>
                </label>
              ))}
            </div>

            {/* Price Range */}
            <div class="space-y-3">
              <h3 class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Price Range</h3>
              <input
                type="range" min="0" max="200" value={maxPrice()}
                onInput={e => setMaxPrice(+e.currentTarget.value)}
                class="w-full accent-secondary"
              />
              <div class="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>$0</span>
                <span class="text-primary font-bold">${maxPrice()}</span>
                <span>$200</span>
              </div>
            </div>

            <button
              onClick={() => { setSearch(''); setCat('All'); setLevel('All'); setMaxPrice(200) }}
              class="w-full py-2 border border-outline-variant text-on-surface-variant rounded-lg hover:bg-surface-container-low transition-colors font-label-md text-label-md"
            >
              Reset Filters
            </button>
          </Motion.div>
        </aside>

        {/* Main */}
        <div class="flex-1 min-w-0">
          {/* Toolbar */}
          <div class="flex items-center justify-between mb-6">
            <p class="font-label-md text-label-md text-on-surface-variant">
              <span class="text-primary font-bold">{filtered().length}</span> courses in {cat() !== 'All' ? cat() : 'All Categories'}
            </p>
            <select
              value={sort()} onChange={e => setSort(e.currentTarget.value)}
              class="bg-surface border border-outline-variant text-on-surface text-label-md font-label-md rounded-lg py-1.5 pl-3 pr-8 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {filtered().length === 0 ? (
            <div class="text-center py-24">
              <span class="material-symbols-outlined text-[64px] text-outline block mb-4">search_off</span>
              <h3 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface-variant mb-2">No courses found</h3>
              <p class="font-body-md text-body-md text-outline">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered().map((c, i) => (
                <Motion.article
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4, easing: 'ease-out' }}
                  class="catalog-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col hover:shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-shadow"
                >
                  <div class="h-48 relative overflow-hidden">
                    <img
                      alt={c.title}
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={c.img}
                    />
                    <div class="absolute top-4 left-4">
                      <span class={`${c.badgeBg} ${c.badgeText} font-label-sm text-label-sm px-2 py-1 rounded`}>
                        {c.category}
                      </span>
                    </div>
                    <div class="absolute top-4 right-4">
                      <span class="bg-surface/90 backdrop-blur-sm text-on-surface font-label-sm text-[10px] px-2 py-1 rounded border border-outline-variant">
                        {c.level}
                      </span>
                    </div>
                  </div>
                  <div class="p-6 flex flex-col flex-grow gap-3">
                    <div class="flex items-center gap-1.5">
                      <span class="material-symbols-outlined text-secondary text-[16px]" style={{ 'font-variation-settings': "'FILL' 1" }}>star</span>
                      <span class="font-label-md text-label-md text-on-surface">{c.rating}</span>
                      <span class="font-label-sm text-label-sm text-on-surface-variant">{c.count}</span>
                    </div>
                    <h3 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface leading-tight line-clamp-2">{c.title}</h3>
                    <p class="font-body-md text-body-md text-on-surface-variant line-clamp-3 flex-1">{c.desc}</p>
                    <div class="mt-auto pt-4 border-t border-surface-container-high flex items-center justify-between">
                      <span class="font-body-lg text-body-lg text-on-surface font-bold">${c.price.toFixed(2)}</span>
                      <div class="flex gap-2">
                        <A
                          href={`/course/${c.id}`}
                          class="px-3 py-1.5 border border-outline-variant text-on-surface rounded font-label-md text-label-md hover:bg-surface-container-low transition-colors"
                        >
                          Details
                        </A>
                        <button class="px-3 py-1.5 bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-on-primary-fixed-variant transition-colors">
                          Enroll
                        </button>
                      </div>
                    </div>
                  </div>
                </Motion.article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {filtered().length > 0 && (
            <div class="flex items-center justify-center gap-2 mt-10">
              <button class="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors">
                <span class="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              {[1, 2, 3].map(n => (
                <button class={`w-9 h-9 rounded font-label-md text-label-md transition-colors ${n === 1 ? 'bg-primary text-on-primary' : 'border border-outline-variant text-on-surface-variant hover:bg-surface-container-low'}`}>
                  {n}
                </button>
              ))}
              <button class="w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors">
                <span class="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
