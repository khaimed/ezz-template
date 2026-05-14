import { onMount } from 'solid-js'
import { A } from '@solidjs/router'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Sidebar from '../components/layout/Sidebar'

gsap.registerPlugin(ScrollTrigger)

const COURSES_DATA = [
  {
    img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=128&fit=crop',
    badge: 'Core Subject',
    title: 'Advanced Calculus II',
    meta: 'Prof. Eleanor Vance • 12 Modules',
    progress: 65,
  },
  {
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=128&fit=crop',
    badge: 'Elective',
    title: 'Intro to Data Structures',
    meta: 'Dr. Alan Chen • 8 Modules',
    progress: 32,
  },
  {
    img: null,
    icon: 'biotech',
    badge: 'Core Subject',
    title: 'Cellular Biology',
    meta: 'Prof. Sarah Jenkins • 15 Modules',
    progress: 8,
  },
]

const ACTIVITY = [
  { bg: 'bg-primary/10', fg: 'text-primary', hoverBg: 'group-hover:bg-primary', icon: 'play_circle', title: 'Derivatives Overview', sub: 'Advanced Calculus II • 2h ago' },
  { bg: 'bg-secondary/10', fg: 'text-secondary', hoverBg: 'group-hover:bg-secondary', icon: 'quiz', title: 'Midterm Quiz Submitted', sub: 'Intro to Data Structures • Yesterday' },
  { bg: 'bg-surface-variant', fg: 'text-on-surface-variant', hoverBg: 'group-hover:bg-outline', icon: 'description', title: 'Read: Chapter 4', sub: 'Cellular Biology • 3 days ago' },
]

const CHART_BARS = [
  { h: '40%', bg: 'bg-secondary-container' },
  { h: '60%', bg: 'bg-secondary' },
  { h: '30%', bg: 'bg-secondary-container' },
  { h: '80%', bg: 'bg-secondary' },
  { h: '50%', bg: 'bg-secondary-container' },
  { h: '90%', bg: 'bg-secondary' },
  { h: '70%', bg: 'bg-primary' },
]

export default function StudentDashboard() {
  let statsRef!: HTMLElement

  onMount(() => {
    gsap.fromTo('.dash-header-section',
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.1 }
    )
    gsap.fromTo('.stat-card',
      { opacity: 0, y: 32, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: statsRef, start: 'top 82%', once: true },
      }
    )
    gsap.fromTo('.course-card-dash',
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out',
        scrollTrigger: { trigger: '.courses-grid', start: 'top 85%', once: true },
      }
    )
    gsap.fromTo('.chart-bar',
      { scaleY: 0, transformOrigin: 'bottom' },
      {
        scaleY: 1, stagger: 0.06, duration: 0.55, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: '.chart-section', start: 'top 85%', once: true },
      }
    )
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  })

  return (
    <div class="bg-background text-on-background font-body-md min-h-screen flex text-body-md overflow-x-hidden">
      <Sidebar variant="student" />

      <main class="flex-1 flex flex-col min-h-screen">
        {/* Top header */}
        <header class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 bg-surface border-b border-outline-variant sticky top-0 z-30 h-16 md:h-20 shrink-0">
          <div class="flex items-center gap-4 md:hidden">
            <button class="text-on-surface-variant">
              <span class="material-symbols-outlined">menu</span>
            </button>
            <span class="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary truncate">EzzamzamiHighSchool</span>
          </div>
          <div class="hidden md:flex flex-1 max-w-md mx-8 relative">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-full focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md text-body-md placeholder-outline text-on-surface"
              placeholder="Search courses, assignments..."
              type="text"
            />
          </div>
          <div class="flex items-center gap-2 md:gap-4 ml-auto">
            <button class="p-2 text-on-surface-variant hover:text-primary transition-colors relative">
              <span class="material-symbols-outlined">notifications</span>
              <span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-error rounded-full border-2 border-surface" />
            </button>
            <button class="p-2 text-on-surface-variant hover:text-primary transition-colors hidden md:block">
              <span class="material-symbols-outlined">dark_mode</span>
            </button>
            <button class="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-outline-variant shrink-0 ml-2">
              <img
                alt="User profile photo"
                class="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
              />
            </button>
          </div>
        </header>

        {/* Dashboard Canvas */}
        <div class="flex-1 overflow-y-auto p-margin-mobile md:p-gutter space-y-6 max-w-container-max mx-auto w-full">
          {/* Hero Card */}
          <section class="dash-header-section bg-surface-container-lowest rounded-xl border border-outline-variant p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center justify-between relative overflow-hidden">
            <div class="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
            <div class="flex-1 space-y-2 relative z-10 w-full">
              <h1 class="font-headline-xl text-headline-xl text-primary font-bold">Welcome back, Alex</h1>
              <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                You're making great progress this semester. You have 2 assignments due this week and are currently ahead in Mathematics.
              </p>
            </div>
            <div class="flex gap-4 w-full md:w-auto shrink-0 relative z-10">
              <div class="bg-secondary-container/30 px-6 py-4 rounded-lg flex flex-col items-center border border-secondary-container">
                <span class="font-headline-lg text-headline-lg text-on-secondary-container font-bold">82%</span>
                <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Overall Average</span>
              </div>
            </div>
          </section>

          {/* Stats Grid */}
          <section ref={statsRef!} class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-gutter">
            <div class="stat-card bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 opacity-0">
              <div class="flex justify-between items-start">
                <div class="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
                  <span class="material-symbols-outlined">library_books</span>
                </div>
                <span class="font-label-sm text-label-sm px-2 py-1 bg-surface-container-high rounded text-on-surface-variant">+2 this month</span>
              </div>
              <div>
                <h3 class="font-headline-lg text-headline-lg font-bold text-on-surface">12</h3>
                <p class="font-label-md text-label-md text-on-surface-variant">Completed Courses</p>
              </div>
            </div>

            <div class="stat-card bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 opacity-0">
              <div class="flex justify-between items-start">
                <div class="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                  <span class="material-symbols-outlined">schedule</span>
                </div>
                <span class="font-label-sm text-label-sm px-2 py-1 bg-surface-container-high rounded text-on-surface-variant">Top 15%</span>
              </div>
              <div>
                <h3 class="font-headline-lg text-headline-lg font-bold text-on-surface">340<span class="text-body-md text-on-surface-variant font-normal ml-1">hrs</span></h3>
                <p class="font-label-md text-label-md text-on-surface-variant">Total Hours Learned</p>
              </div>
            </div>

            <div class="stat-card bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 opacity-0">
              <div class="flex justify-between items-start">
                <div class="w-10 h-10 rounded-lg bg-tertiary-container text-on-tertiary-container flex items-center justify-center">
                  <span class="material-symbols-outlined">workspace_premium</span>
                </div>
                <a href="#" class="font-label-sm text-label-sm text-primary hover:underline">View all</a>
              </div>
              <div>
                <h3 class="font-headline-lg text-headline-lg font-bold text-on-surface">4</h3>
                <p class="font-label-md text-label-md text-on-surface-variant">Certificates Earned</p>
              </div>
            </div>
          </section>

          {/* Main 2-col */}
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Courses */}
            <div class="lg:col-span-2 space-y-6">
              <div class="flex justify-between items-center">
                <h2 class="font-headline-lg text-[24px] font-bold text-primary">My Enrolled Courses</h2>
                <A href="/catalog" class="px-4 py-2 border border-outline text-on-surface rounded-full hover:bg-surface-container-high transition-colors font-label-md text-label-md">
                  View Catalog
                </A>
              </div>
              <div class="courses-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COURSES_DATA.map(c => (
                  <div class="course-card-dash bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col group cursor-pointer hover:shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-shadow opacity-0">
                    <div class="h-32 relative overflow-hidden bg-surface-variant">
                      {c.img ? (
                        <img alt={c.title} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={c.img} />
                      ) : (
                        <div class="w-full h-full flex items-center justify-center bg-surface-container-low border-b border-outline-variant">
                          <span class={`material-symbols-outlined text-outline text-[48px]`}>{(c as any).icon}</span>
                        </div>
                      )}
                      <div class="absolute top-2 left-2 px-2 py-1 bg-surface/90 backdrop-blur-sm rounded text-primary font-label-sm text-[10px] font-bold tracking-wide uppercase border border-outline-variant">
                        {c.badge}
                      </div>
                    </div>
                    <div class="p-4 flex-1 flex flex-col">
                      <h3 class="font-headline-lg text-[18px] font-semibold text-on-surface mb-1 leading-snug">{c.title}</h3>
                      <p class="font-body-md text-[14px] text-on-surface-variant mb-4 flex-1">{c.meta}</p>
                      <div class="w-full mt-auto">
                        <div class="flex justify-between mb-1">
                          <span class="font-label-sm text-[12px] text-on-surface-variant">Progress</span>
                          <span class="font-label-sm text-[12px] font-semibold text-primary">{c.progress}%</span>
                        </div>
                        <div class="w-full bg-surface-container-high rounded-full h-1.5 overflow-hidden">
                          <div class="bg-secondary h-1.5 rounded-full" style={{ width: `${c.progress}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add card */}
                <div class="bg-surface-container-lowest rounded-xl border border-dashed border-outline-variant flex flex-col items-center justify-center p-6 text-center hover:bg-surface-container-low transition-colors cursor-pointer">
                  <div class="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-outline mb-3">
                    <span class="material-symbols-outlined">add</span>
                  </div>
                  <h3 class="font-label-md text-label-md font-semibold text-on-surface">Explore More Courses</h3>
                  <p class="font-body-md text-[14px] text-on-surface-variant mt-1">Browse catalog to enroll in new subjects.</p>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div class="space-y-6">
              {/* Activity Chart */}
              <div class="chart-section bg-surface-container-lowest rounded-xl border border-outline-variant p-5 flex flex-col relative overflow-hidden">
                <div class="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
                <div class="flex justify-between items-center mb-6 relative z-10">
                  <h2 class="font-label-md text-[16px] font-bold text-on-surface">Learning Activity</h2>
                  <span class="font-label-sm text-label-sm text-on-surface-variant">Last 30 Days</span>
                </div>
                <div class="h-32 flex items-end justify-between gap-1 mt-auto relative z-10 border-b border-outline-variant pb-2">
                  {CHART_BARS.map(bar => (
                    <div class={`chart-bar w-full ${bar.bg} rounded-t-sm`} style={{ height: bar.h }} />
                  ))}
                </div>
                <div class="flex justify-between mt-2 font-label-sm text-[10px] text-outline px-1">
                  <span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span>
                </div>
              </div>

              {/* Recent Activity */}
              <div class="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 flex flex-col">
                <div class="flex justify-between items-center mb-4">
                  <h2 class="font-label-md text-[16px] font-bold text-on-surface">Recent Activity</h2>
                </div>
                <div class="space-y-4">
                  {ACTIVITY.map((item, i) => (
                    <Motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                      class="flex gap-3 items-start group cursor-pointer"
                    >
                      <div class={`w-8 h-8 rounded-full ${item.bg} ${item.fg} flex items-center justify-center shrink-0 mt-0.5 ${item.hoverBg} group-hover:text-on-primary transition-colors`}>
                        <span class="material-symbols-outlined text-[16px]">{item.icon}</span>
                      </div>
                      <div>
                        <h4 class="font-label-md text-[14px] text-on-surface font-semibold group-hover:text-primary transition-colors">{item.title}</h4>
                        <p class="font-body-md text-[12px] text-on-surface-variant">{item.sub}</p>
                      </div>
                    </Motion.div>
                  ))}
                </div>
                <button class="w-full mt-6 py-2 border border-outline-variant text-on-surface-variant rounded-lg hover:bg-surface-container-high transition-colors font-label-md text-label-md text-sm">
                  View Full History
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
