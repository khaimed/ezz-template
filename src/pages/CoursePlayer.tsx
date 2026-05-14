import { createSignal, onMount, For } from 'solid-js'
import { A } from '@solidjs/router'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'

const SECTIONS = [
  {
    title: 'Section 1: Vectors & Geometry',
    collapsed: true, completed: true,
    lessons: [
      { title: 'Introduction to Vectors', duration: '15 min', done: true },
      { title: '3D Coordinate Systems', duration: '22 min', done: true },
      { title: 'Dot and Cross Products', duration: '18 min', done: true },
    ],
  },
  {
    title: 'Section 2: Partial Derivatives',
    collapsed: false, active: true,
    lessons: [
      { title: 'Functions of Several Variables', duration: '20 min', done: true },
      { title: 'Partial Derivatives & Chain Rule', duration: '25 min', done: false, current: true },
      { title: 'Directional Derivatives', duration: '18 min', done: false },
      { title: 'Gradient and Lagrange Multipliers', duration: '30 min', done: false, locked: true },
    ],
  },
  { title: 'Section 3: Multiple Integrals', collapsed: true, locked: true, lessons: [] },
  { title: 'Section 4: Vector Calculus', collapsed: true, locked: true, lessons: [] },
]

const TABS = ['Overview', 'Resources', 'Q&A', 'Live Session Room']

export default function CoursePlayer() {
  const [openSection, setOpenSection] = createSignal(1)
  const [activeTab, setActiveTab] = createSignal(0)
  const [playing, setPlaying] = createSignal(false)
  const [progress, setProgress] = createSignal(35)

  onMount(() => {
    gsap.fromTo('.player-header', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5 })
    gsap.fromTo('.player-left', { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.1 })
    gsap.fromTo('.player-right', { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out', delay: 0.15 })
  })

  return (
    <div class="bg-inverse-surface text-inverse-on-surface min-h-screen flex flex-col font-body-md" style={{ color: '#f0f0f3' }}>
      {/* Header */}
      <header class="player-header bg-inverse-surface border-b border-outline/30 h-14 flex items-center justify-between px-4 md:px-6 shrink-0 sticky top-0 z-50">
        <div class="flex items-center gap-3">
          <A
            href="/catalog"
            class="flex items-center gap-1.5 font-label-md text-label-md text-inverse-on-surface/70 hover:text-secondary-container transition-colors"
          >
            <span class="material-symbols-outlined text-[18px]">arrow_back</span>
            <span class="hidden sm:inline">Back to Courses</span>
          </A>
          <div class="w-px h-5 bg-outline/30 mx-1" />
          <span class="font-label-md text-label-md text-inverse-on-surface truncate max-w-md lg:max-w-xl">
            Advanced Calculus II: Partial Derivatives
          </span>
        </div>
        <div class="flex items-center gap-3">
          <div class="hidden sm:flex items-center gap-2">
            <span class="font-label-sm text-label-sm text-inverse-on-surface/60">{progress()}% complete</span>
            <div class="w-32 h-2 bg-outline/30 rounded-full overflow-hidden">
              <div class="h-full bg-secondary-container rounded-full transition-all" style={{ width: `${progress()}%` }} />
            </div>
          </div>
          <span class="font-label-sm text-label-sm px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-bold">
            {progress()}%
          </span>
        </div>
      </header>

      {/* Main */}
      <div class="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Pane */}
        <div class="player-left flex-1 flex flex-col min-w-0">
          {/* Video Player */}
          <div
            class="w-full bg-black aspect-video relative flex-shrink-0 group cursor-pointer"
            onClick={() => setPlaying(v => !v)}
          >
            <img
              src="https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&h=675&fit=crop"
              class="w-full h-full object-cover opacity-30 mix-blend-screen"
              alt="Lecture"
            />
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center hover:scale-105 transition-transform shadow-xl">
                <span class="material-symbols-outlined text-on-primary text-[36px]" style={{ 'font-variation-settings': "'FILL' 1" }}>
                  {playing() ? 'pause' : 'play_arrow'}
                </span>
              </div>
            </div>
            {/* Control bar */}
            <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div class="space-y-2">
                <input
                  type="range" min="0" max="100" value={progress()}
                  onInput={e => setProgress(+e.currentTarget.value)}
                  class="w-full accent-secondary-container h-1 cursor-pointer"
                  onClick={e => e.stopPropagation()}
                />
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <button onClick={e => { e.stopPropagation(); setPlaying(v => !v) }} class="text-white hover:text-secondary-container transition-colors">
                      <span class="material-symbols-outlined text-[22px]" style={{ 'font-variation-settings': "'FILL' 1" }}>
                        {playing() ? 'pause' : 'play_arrow'}
                      </span>
                    </button>
                    <span class="font-label-sm text-label-sm text-white/80">
                      {Math.floor(progress() * 0.255)}:{String(Math.floor((progress() * 0.255 % 1) * 60)).padStart(2, '0')} / 25:30
                    </span>
                    <span class="material-symbols-outlined text-white text-[18px]">volume_up</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <button onClick={e => e.stopPropagation()} class="text-white hover:text-secondary-container transition-colors">
                      <span class="material-symbols-outlined text-[18px]">closed_caption</span>
                    </button>
                    <button onClick={e => e.stopPropagation()} class="text-white hover:text-secondary-container transition-colors">
                      <span class="material-symbols-outlined text-[18px]">fullscreen</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div class="flex border-b border-outline/30 bg-inverse-surface">
            {TABS.map((tab, i) => (
              <button
                onClick={() => setActiveTab(i)}
                class={`px-4 md:px-6 py-3.5 font-label-md text-label-md whitespace-nowrap transition-all border-b-2 ${
                  activeTab() === i
                    ? 'border-secondary-container text-secondary-container'
                    : 'border-transparent text-inverse-on-surface/60 hover:text-inverse-on-surface/90'
                }`}
              >
                {tab}
                {i === 2 && (
                  <span class="ml-1.5 w-4 h-4 bg-error text-on-error text-[10px] font-bold rounded-full inline-flex items-center justify-center">3</span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div class="flex-1 p-6 md:p-8 overflow-y-auto">
            {activeTab() === 0 && (
              <Motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                class="max-w-2xl space-y-5"
              >
                <p class="font-label-sm text-label-sm text-secondary-container uppercase tracking-wider">Section 2 · Lesson 5</p>
                <h2 class="font-headline-lg text-headline-lg text-inverse-on-surface">Partial Derivatives & Chain Rule</h2>
                <div class="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face"
                    class="w-12 h-12 rounded-full object-cover"
                    alt="Instructor"
                  />
                  <div>
                    <div class="font-label-md text-label-md font-semibold text-inverse-on-surface">Prof. Khalid Mansouri</div>
                    <div class="font-label-sm text-label-sm text-inverse-on-surface/60">Professor of Applied Mathematics</div>
                  </div>
                </div>
                <p class="font-body-md text-body-md text-inverse-on-surface/70 leading-relaxed max-w-[70ch]">
                  In this lesson, we explore how partial derivatives extend the concept of differentiation to functions of multiple variables. You'll learn to compute partial derivatives, apply the multivariable chain rule, and use these tools to analyze optimization problems in higher dimensions.
                </p>
                <div class="flex gap-3 pt-2">
                  <button class="flex items-center gap-2 px-4 py-2 rounded border border-outline/50 text-inverse-on-surface/70 font-label-md text-label-md hover:border-outline transition-colors">
                    <span class="material-symbols-outlined text-[16px]">navigate_before</span>
                    Previous
                  </button>
                  <button class="flex items-center gap-2 px-4 py-2 rounded bg-secondary text-on-secondary font-label-md text-label-md hover:bg-secondary/90 transition-colors">
                    Next Lesson
                    <span class="material-symbols-outlined text-[16px]">navigate_next</span>
                  </button>
                </div>
              </Motion.div>
            )}
          </div>
        </div>

        {/* Right Sidebar — Curriculum */}
        <aside class="player-right w-full lg:w-[400px] bg-surface-container-low border-l border-outline-variant h-full overflow-y-auto hide-scrollbar shrink-0">
          <div class="p-5 border-b border-outline-variant bg-surface-container-low sticky top-0 z-10">
            <h2 class="font-headline-lg-mobile text-headline-lg-mobile font-semibold text-on-surface">Curriculum</h2>
            <p class="font-label-sm text-label-sm text-on-surface-variant mt-1">8 of 24 lessons completed</p>
            <div class="mt-3 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div class="h-full bg-secondary rounded-full" style={{ width: `${progress()}%` }} />
            </div>
          </div>

          <div class="divide-y divide-outline-variant">
            <For each={SECTIONS}>
              {(section, si) => (
                <div>
                  <button
                    class={`w-full flex items-center justify-between px-5 py-4 text-left hover:bg-surface-container-high transition-colors ${
                      section.active ? 'bg-surface-container' : ''
                    }`}
                    onClick={() => setOpenSection(openSection() === si() ? -1 : si())}
                  >
                    <div class="flex items-center gap-2 min-w-0">
                      <span
                        class="material-symbols-outlined text-[16px] shrink-0"
                        style={{
                          color: section.completed ? '#006a6a' : section.locked ? '#c2c7d1' : '#006a6a',
                          'font-variation-settings': section.completed ? "'FILL' 1" : "'FILL' 0",
                        }}
                      >
                        {section.completed ? 'check_circle' : section.locked ? 'lock' : 'radio_button_unchecked'}
                      </span>
                      <span class={`font-label-md text-label-md leading-snug ${section.locked ? 'text-on-surface-variant/50' : 'text-on-surface'}`}>
                        {section.title}
                      </span>
                    </div>
                    <span
                      class="material-symbols-outlined text-on-surface-variant text-[20px] shrink-0 ml-2 transition-transform duration-200"
                      style={{ transform: openSection() === si() ? 'rotate(180deg)' : 'none' }}
                    >
                      expand_more
                    </span>
                  </button>

                  {openSection() === si() && section.lessons.length > 0 && (
                    <div class="divide-y divide-outline-variant/50">
                      <For each={section.lessons}>
                        {lesson => (
                          <div
                            class={`flex items-start gap-4 p-4 hover:bg-surface-variant/30 transition-colors cursor-pointer ${
                              lesson.current ? 'bg-secondary-container/30 border-l-4 border-primary' : ''
                            } ${lesson.locked ? 'opacity-60 cursor-not-allowed' : ''}`}
                          >
                            <span
                              class="material-symbols-outlined text-[18px] shrink-0 mt-0.5"
                              style={{
                                color: lesson.done ? '#006a6a' : lesson.locked ? '#c2c7d1' : lesson.current ? '#00355f' : '#42474f',
                                'font-variation-settings': (lesson.done || lesson.current) ? "'FILL' 1" : "'FILL' 0",
                              }}
                            >
                              {lesson.done ? 'check_circle' : lesson.locked ? 'lock' : lesson.current ? 'play_circle' : 'radio_button_unchecked'}
                            </span>
                            <div class="flex-1 min-w-0">
                              <p class={`font-label-md text-label-md leading-snug ${lesson.current ? 'text-primary font-bold' : 'text-on-surface'}`}>
                                {lesson.title}
                              </p>
                              <p class="font-label-sm text-label-sm text-on-surface-variant mt-0.5">{lesson.duration}</p>
                            </div>
                          </div>
                        )}
                      </For>
                    </div>
                  )}
                </div>
              )}
            </For>
          </div>
        </aside>
      </div>
    </div>
  )
}
