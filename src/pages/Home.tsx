import { onMount } from 'solid-js'
import { useNavigate } from '@solidjs/router'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

gsap.registerPlugin(ScrollTrigger)

const COURSES = [
  {
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=192&fit=crop',
    badgeBg: 'bg-secondary-container',
    badgeText: 'text-on-secondary-container',
    badge: 'Computer Science',
    title: 'Advanced Data Structures',
    desc: 'A comprehensive study of algorithmic efficiency, memory management, and complex data organization.',
    rating: '4.9',
    count: '(120)',
    term: 'Fall Term',
  },
  {
    img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=192&fit=crop',
    badgeBg: 'bg-tertiary-container',
    badgeText: 'text-on-tertiary-container',
    badge: 'Physical Sciences',
    title: 'Quantum Mechanics I',
    desc: 'An introduction to the principles of quantum theory, wave mechanics, and atomic structure.',
    rating: '4.8',
    count: '(85)',
    term: 'Spring Term',
  },
  {
    img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=192&fit=crop',
    badgeBg: 'bg-primary-container',
    badgeText: 'text-on-primary-container',
    badge: 'Humanities',
    title: 'Modernist Literature',
    desc: 'Analyzing the narrative structures and thematic complexities of early 20th-century literary movements.',
    rating: '4.9',
    count: '(210)',
    term: 'Fall Term',
  },
]

const STATS = [
  { value: '2,500+', label: 'Active Students' },
  { value: '150', label: 'Expert Instructors' },
  { value: '300+', label: 'Specialized Courses' },
  { value: '98%', label: 'Success Rate' },
]

export default function Home() {
  const navigate = useNavigate()

  onMount(() => {
    // Hero entrance
    const tl = gsap.timeline({ delay: 0.2 })
    tl.fromTo('.hero-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' })
      .fromTo('.hero-h1', { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, '-=0.2')
      .fromTo('.hero-p', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .fromTo('.hero-cta', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.2')
      .fromTo('.hero-img', { opacity: 0, x: 40, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')

    // Stats
    gsap.fromTo('.stat-item',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: 'power2.out',
        scrollTrigger: { trigger: '.stats-section', start: 'top 80%', once: true },
      }
    )

    // Course cards
    gsap.fromTo('.course-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, stagger: 0.12, duration: 0.55, ease: 'power3.out',
        scrollTrigger: { trigger: '.courses-section', start: 'top 78%', once: true },
      }
    )

    // Contact
    gsap.fromTo('.contact-left', { opacity: 0, x: -40 }, {
      opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-section', start: 'top 78%', once: true },
    })
    gsap.fromTo('.contact-right', { opacity: 0, x: 40 }, {
      opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-section', start: 'top 78%', once: true },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  })

  return (
    <div class="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />

      <main class="flex-grow flex flex-col">
        {/* Hero */}
        <section class="w-full max-w-container-max mx-auto px-margin-desktop max-md:px-margin-mobile py-24 flex flex-col lg:flex-row items-center gap-16">
          <div class="flex-1 flex flex-col items-start gap-6">
            <span class="hero-badge font-label-sm text-label-sm text-secondary bg-secondary-container px-3 py-1 rounded-full uppercase tracking-wider opacity-0">
              Academic Excellence
            </span>
            <h1 class="hero-h1 font-headline-xl text-headline-xl text-primary max-w-2xl opacity-0">
              Empowering Minds for a Digital Future.
            </h1>
            <p class="hero-p font-body-lg text-body-lg text-on-surface-variant max-w-xl opacity-0">
              Experience a curriculum designed for clarity, depth, and rigorous academic pursuit. Join a community dedicated to intellectual growth and technological mastery.
            </p>
            <div class="hero-cta flex flex-wrap items-center gap-4 mt-4 opacity-0">
              <button
                onClick={() => navigate('/catalog')}
                class="bg-primary text-on-primary font-label-md text-label-md px-6 py-3 rounded-DEFAULT hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 shadow-[0px_4px_20px_rgba(0,53,95,0.15)]"
              >
                Explore Catalog
                <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <button class="border border-outline text-primary font-label-md text-label-md px-6 py-3 rounded-DEFAULT hover:bg-surface-container-low transition-colors flex items-center gap-2">
                <span class="material-symbols-outlined text-[18px]">play_circle</span>
                Watch Video
              </button>
            </div>
          </div>

          <div class="hero-img flex-1 w-full max-w-lg relative opacity-0">
            <div class="absolute inset-0 bg-primary/5 rounded-xl translate-x-4 translate-y-4 -z-10" />
            <img
              alt="Students in a modern academic environment"
              class="w-full h-auto rounded-xl object-cover border border-outline-variant shadow-sm"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
            />
          </div>
        </section>

        {/* Statistics */}
        <section class="stats-section w-full bg-surface-container-low border-y border-outline-variant py-16">
          <div class="max-w-container-max mx-auto px-margin-desktop max-md:px-margin-mobile">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-outline-variant">
              {STATS.map(s => (
                <div class="stat-item flex flex-col items-center text-center px-4 opacity-0">
                  <span class="font-headline-xl text-headline-xl text-secondary">{s.value}</span>
                  <span class="font-label-md text-label-md text-on-surface-variant mt-2">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section class="courses-section w-full max-w-container-max mx-auto px-margin-desktop max-md:px-margin-mobile py-24 flex flex-col gap-12">
          <div class="flex justify-between items-end">
            <div>
              <h2 class="font-headline-lg text-headline-lg text-primary">Featured Curriculum</h2>
              <p class="font-body-md text-body-md text-on-surface-variant mt-2">Rigorous programs designed for the modern scholar.</p>
            </div>
            <a href="/catalog" class="hidden sm:flex font-label-md text-label-md text-secondary hover:text-on-secondary-container items-center gap-1 transition-colors">
              View full catalog
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map(c => (
              <article class="course-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col hover:shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-shadow opacity-0">
                <div class="h-48 relative">
                  <img alt={c.title} class="w-full h-full object-cover" src={c.img} />
                  <div class="absolute top-4 left-4">
                    <span class={`${c.badgeBg} ${c.badgeText} font-label-sm text-label-sm px-2 py-1 rounded`}>
                      {c.badge}
                    </span>
                  </div>
                </div>
                <div class="p-6 flex flex-col flex-grow gap-4">
                  <h3 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface leading-tight">{c.title}</h3>
                  <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">{c.desc}</p>
                  <div class="mt-auto flex items-center justify-between pt-4 border-t border-surface-container-high">
                    <div class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-secondary text-[20px]" style={{ 'font-variation-settings': "'FILL' 1" }}>star</span>
                      <span class="font-label-md text-label-md text-on-surface">{c.rating}</span>
                      <span class="font-label-sm text-label-sm text-on-surface-variant">{c.count}</span>
                    </div>
                    <span class="font-label-md text-label-md text-primary font-bold">{c.term}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <a href="/catalog" class="sm:hidden font-label-md text-label-md text-secondary border border-outline-variant py-3 rounded-DEFAULT text-center hover:bg-surface-container-low transition-colors w-full">
            View full catalog
          </a>
        </section>

        {/* Contact */}
        <section id="contact" class="contact-section w-full bg-surface-container-lowest border-t border-outline-variant">
          <div class="max-w-container-max mx-auto px-margin-desktop max-md:px-margin-mobile py-24">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Contact Info */}
              <div class="contact-left flex flex-col gap-8">
                <div>
                  <h2 class="font-headline-lg text-headline-lg text-primary">Get in Touch</h2>
                  <p class="font-body-md text-body-md text-on-surface-variant mt-2 max-w-md">
                    Our admissions and support staff are available to assist with any inquiries regarding curriculum, enrollment, or institutional partnerships.
                  </p>
                </div>
                <div class="flex flex-col gap-6">
                  {[
                    { icon: 'location_on', label: 'Main Campus', value: '1200 Academic Quadrangle\nInnovation District, CA 90210' },
                    { icon: 'mail', label: 'General Inquiries', value: 'admissions@ezzamzami.edu' },
                    { icon: 'call', label: 'Phone Directory', value: '+1 (555) 867-5309' },
                  ].map(item => (
                    <div class="flex items-start gap-4">
                      <div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-primary text-[20px]">{item.icon}</span>
                      </div>
                      <div>
                        <span class="block font-label-md text-label-md text-on-surface font-semibold mb-1">{item.label}</span>
                        <span class="block font-body-md text-body-md text-on-surface-variant whitespace-pre-line">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div class="contact-right bg-surface rounded-xl p-8 border border-outline-variant">
                <form class="flex flex-col gap-6" onSubmit={e => e.preventDefault()}>
                  <div class="flex flex-col gap-2">
                    <label class="font-label-sm text-label-sm text-on-surface" for="name">Full Name</label>
                    <input
                      class="bg-surface-container-lowest border border-outline text-on-surface text-body-md rounded-DEFAULT px-4 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      id="name" name="name" placeholder="Jane Doe" type="text"
                    />
                  </div>
                  <div class="flex flex-col gap-2">
                    <label class="font-label-sm text-label-sm text-on-surface" for="email">Institutional Email</label>
                    <input
                      class="bg-surface-container-lowest border border-outline text-on-surface text-body-md rounded-DEFAULT px-4 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                      id="email" name="email" placeholder="jane.doe@university.edu" type="email"
                    />
                  </div>
                  <div class="flex flex-col gap-2">
                    <label class="font-label-sm text-label-sm text-on-surface" for="message">Message</label>
                    <textarea
                      class="bg-surface-container-lowest border border-outline text-on-surface text-body-md rounded-DEFAULT px-4 py-3 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-y"
                      id="message" name="message" placeholder="How can we assist you?" rows="4"
                    />
                  </div>
                  <button
                    type="submit"
                    class="bg-primary text-on-primary font-label-md text-label-md py-3 px-6 rounded-DEFAULT hover:bg-on-primary-fixed-variant transition-colors mt-2 w-full sm:w-auto self-start"
                  >
                    Submit Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
