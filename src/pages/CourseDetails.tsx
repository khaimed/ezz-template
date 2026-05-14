import { useParams } from '@solidjs/router'
import { createSignal, onMount } from 'solid-js'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useApp } from '../store/app'

gsap.registerPlugin(ScrollTrigger)

const CURRICULUM = [
  {
    title: 'Section 1: Vectors and Geometry of Space',
    lessons: [
      { title: 'Introduction to Vectors', duration: '15:20', free: true },
      { title: '3D Coordinate Systems', duration: '22:15', free: false },
      { title: 'Dot and Cross Products', duration: '18:45', free: false },
    ],
  },
  {
    title: 'Section 2: Partial Derivatives',
    lessons: [
      { title: 'Functions of Several Variables', duration: '20:10', free: false },
      { title: 'Partial Derivatives & Chain Rule', duration: '25:30', free: false },
    ],
  },
  {
    title: 'Section 3: Multiple Integrals',
    lessons: [
      { title: 'Double Integrals', duration: '28:00', free: false },
      { title: 'Triple Integrals', duration: '30:15', free: false },
    ],
  },
]

const REVIEWS = [
  { name: 'Karim A.', initials: 'KA', bg: 'bg-secondary-container', fg: 'text-on-secondary-container', rating: 5, review: 'Exceptional course! The instructor breaks down complex concepts with remarkable clarity. My exam scores improved significantly after taking this course.' },
  { name: 'Nadia B.', initials: 'NB', bg: 'bg-primary-container', fg: 'text-on-primary-container', rating: 5, review: 'The structured approach to multivariable calculus is outstanding. The practice problems and video explanations are top-tier.' },
]

export default function CourseDetails() {
  const params = useParams()
  const { addToCart } = useApp()
  const [openSection, setOpenSection] = createSignal(0)
  const [playing, setPlaying] = createSignal(false)

  onMount(() => {
    const tl = gsap.timeline({ delay: 0.15 })
    tl.fromTo('.cd-breadcrumb', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4 })
      .fromTo('.cd-hero', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, '-=0.15')
      .fromTo('.cd-sidebar-sticky', { opacity: 0, x: 32 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, '-=0.45')

    gsap.fromTo('.curriculum-section',
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.4, ease: 'power2.out',
        scrollTrigger: { trigger: '.curriculum-container', start: 'top 80%', once: true },
      }
    )
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  })

  return (
    <div class="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">
      <Navbar />

      <main class="flex-grow">
        {/* Breadcrumb */}
        <div class="cd-breadcrumb w-full max-w-container-max mx-auto px-margin-desktop max-md:px-margin-mobile pt-8 opacity-0">
          <nav class="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
            <a href="/" class="hover:text-primary transition-colors">Home</a>
            <span class="material-symbols-outlined text-[14px]">chevron_right</span>
            <a href="/catalog" class="hover:text-primary transition-colors">Mathematics</a>
            <span class="material-symbols-outlined text-[14px]">chevron_right</span>
            <span class="text-primary">Advanced Calculus II</span>
          </nav>
        </div>

        <div class="w-full max-w-container-max mx-auto px-margin-desktop max-md:px-margin-mobile py-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <div class="lg:col-span-8 space-y-10">
              {/* Hero */}
              <div class="cd-hero space-y-4 opacity-0">
                <h1 class="font-headline-xl text-headline-xl text-primary">Advanced Calculus II: Multivariate Dynamics</h1>
                <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                  A comprehensive study of multivariable calculus, vector fields, and differential equations for advanced students.
                </p>
                <div class="flex flex-wrap items-center gap-5 font-label-md text-label-md text-on-surface-variant">
                  <div class="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <span class="material-symbols-outlined text-secondary text-[18px]" style={{ 'font-variation-settings': "'FILL' 1" }}>star</span>
                    ))}
                    <span class="ml-1 text-on-surface font-bold">4.8</span>
                    <span class="text-on-surface-variant">(12,450 students)</span>
                  </div>
                  <span>Prof. Khalid Mansouri</span>
                  <span>52 hours</span>
                  <span class="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded text-label-sm font-label-sm">Advanced</span>
                </div>
              </div>

              {/* Promo Video */}
              <div
                class="aspect-video rounded-xl overflow-hidden group border border-outline-variant relative cursor-pointer bg-inverse-surface"
                onClick={() => setPlaying(v => !v)}
              >
                <img
                  alt="Course preview"
                  class="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                  src="https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=450&fit=crop"
                />
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <span class="material-symbols-outlined text-on-primary text-[28px]" style={{ 'font-variation-settings': "'FILL' 1" }}>
                      {playing() ? 'pause' : 'play_arrow'}
                    </span>
                  </div>
                </div>
                <div class="absolute bottom-4 left-4">
                  <span class="font-label-sm text-label-sm text-on-primary bg-black/50 px-3 py-1 rounded-full">Preview • 3:45</span>
                </div>
              </div>

              {/* About */}
              <div class="space-y-4">
                <h2 class="font-headline-lg text-headline-lg text-primary">About This Course</h2>
                <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  This comprehensive course covers multivariate calculus from foundational vector algebra through advanced topics in differential equations and vector calculus. Designed for high school students advancing to university-level mathematics, each module builds systematically on previous concepts.
                </p>
                <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  You'll develop strong intuition for multi-dimensional spaces through interactive visualizations, worked examples, and challenging problem sets. Upon completion, you'll be fully prepared for engineering and science programs at the university level.
                </p>
              </div>

              {/* Curriculum */}
              <div class="curriculum-container space-y-4">
                <h2 class="font-headline-lg text-headline-lg text-primary">Course Curriculum</h2>
                <div class="space-y-2">
                  {CURRICULUM.map((section, si) => (
                    <div class="curriculum-section border border-outline-variant rounded-lg overflow-hidden opacity-0">
                      <button
                        class="w-full flex items-center justify-between px-5 py-4 text-left bg-surface-container-lowest hover:bg-surface-container-low transition-colors group"
                        onClick={() => setOpenSection(openSection() === si ? -1 : si)}
                      >
                        <div class="flex items-center gap-3">
                          <span class="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-xs font-bold font-label-sm">
                            {si + 1}
                          </span>
                          <span class="font-label-md text-label-md text-on-surface font-semibold">{section.title}</span>
                        </div>
                        <div class="flex items-center gap-3">
                          <span class="font-label-sm text-label-sm text-on-surface-variant">{section.lessons.length} lessons</span>
                          <span
                            class="material-symbols-outlined text-on-surface-variant text-[20px] transition-transform duration-200"
                            style={{ transform: openSection() === si ? 'rotate(180deg)' : 'none' }}
                          >
                            expand_more
                          </span>
                        </div>
                      </button>
                      {openSection() === si && (
                        <div class="border-t border-outline-variant">
                          {section.lessons.map(lesson => (
                            <div class="flex items-center justify-between px-5 py-3 border-b border-surface-container-high last:border-0 hover:bg-surface-container-low transition-colors">
                              <div class="flex items-center gap-3">
                                <span class="material-symbols-outlined text-[18px]" style={{ color: lesson.free ? '#006a6a' : '#c2c7d1' }}>
                                  {lesson.free ? 'play_circle' : 'lock'}
                                </span>
                                <span class="font-body-md text-body-md text-on-surface">{lesson.title}</span>
                                {lesson.free && (
                                  <span class="font-label-sm text-label-sm bg-secondary-container text-on-secondary-container px-1.5 py-0.5 rounded">Free</span>
                                )}
                              </div>
                              <span class="font-label-sm text-label-sm text-on-surface-variant">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructor */}
              <div class="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex gap-5">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&crop=face"
                  class="w-24 h-24 rounded-full object-cover border-2 border-primary-container shrink-0"
                  alt="Instructor"
                />
                <div class="space-y-2">
                  <h3 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">Prof. Khalid Mansouri</h3>
                  <p class="font-label-md text-label-md text-secondary">Professor of Applied Mathematics</p>
                  <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    With over 15 years of teaching experience, Prof. Mansouri is renowned for his ability to make complex mathematical concepts accessible and intuitive. Former researcher at MIT, now dedicated to high school and university preparation curricula.
                  </p>
                </div>
              </div>

              {/* Reviews */}
              <div class="space-y-4">
                <h2 class="font-headline-lg text-headline-lg text-primary">Student Reviews</h2>
                <div class="space-y-4">
                  {REVIEWS.map((review, i) => (
                    <Motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      class="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 space-y-3"
                    >
                      <div class="flex items-center gap-3">
                        <div class={`w-10 h-10 ${review.bg} ${review.fg} rounded-full flex items-center justify-center font-bold font-label-md`}>
                          {review.initials}
                        </div>
                        <div>
                          <div class="font-label-md text-label-md font-semibold text-on-surface">{review.name}</div>
                          <div class="flex">
                            {[1,2,3,4,5].map(() => (
                              <span class="material-symbols-outlined text-secondary text-[14px]" style={{ 'font-variation-settings': "'FILL' 1" }}>star</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">{review.review}</p>
                    </Motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <div class="lg:col-span-4">
              <div class="cd-sidebar-sticky sticky top-24 bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden opacity-0">
                <div class="p-6 space-y-5">
                  <div class="font-headline-xl text-headline-xl text-on-surface">$149.99</div>
                  <div class="space-y-3">
                    <button
                      onClick={addToCart}
                      class="w-full bg-primary text-on-primary py-3 rounded font-label-md text-label-md font-bold hover:bg-on-primary-fixed-variant transition-colors flex items-center justify-center gap-2"
                    >
                      <span class="material-symbols-outlined text-[18px]">shopping_cart</span>
                      Add to Cart
                    </button>
                    <button class="w-full bg-surface-container-lowest border border-primary text-primary py-3 rounded font-label-md text-label-md font-bold hover:bg-surface-container-low transition-colors">
                      Buy Now
                    </button>
                  </div>
                  <p class="font-label-sm text-label-sm text-on-surface-variant text-center">30-day money-back guarantee</p>

                  <div class="border-t border-outline-variant pt-4 space-y-3">
                    <h4 class="font-label-md text-label-md font-semibold text-on-surface">This course includes:</h4>
                    {[
                      { icon: 'schedule', text: '52 hours on-demand video' },
                      { icon: 'description', text: '15 downloadable resources' },
                      { icon: 'all_inclusive', text: 'Full lifetime access' },
                      { icon: 'phone_android', text: 'Access on mobile & desktop' },
                      { icon: 'military_tech', text: 'Certificate of completion' },
                    ].map(item => (
                      <div class="flex items-center gap-2.5 font-body-md text-body-md text-on-surface-variant">
                        <span class="material-symbols-outlined text-secondary text-[18px]">{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
