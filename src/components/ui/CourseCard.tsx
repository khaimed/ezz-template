import { A } from '@solidjs/router'
import { Motion } from 'solid-motionone'
import { useApp } from '../../store/app'

interface CourseCardProps {
  course: {
    id: number
    title: string
    category: string
    instructor: string
    rating: number
    students: number
    price: number
    duration: string
    level: string
    image: string
    description: string
    progress?: number
  }
  showProgress?: boolean
  index?: number
}

export default function CourseCard(props: CourseCardProps) {
  const { addToCart } = useApp()
  const course = () => props.course

  const levelColor = () => {
    const map: Record<string, string> = {
      Beginner: '#006a6a',
      Intermediate: '#00355f',
      Advanced: '#443000',
    }
    return map[course().level] || '#006a6a'
  }

  return (
    <Motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (props.index ?? 0) * 0.08, duration: 0.4, easing: 'ease-out' }}
      class="group rounded-xl overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,53,95,0.12)]"
      style={{
        background: 'white',
        border: '1px solid #c1c7ce',
      }}
    >
      {/* Thumbnail */}
      <div class="relative overflow-hidden h-48 bg-[#e2e2e5]">
        <img
          src={course().image}
          alt={course().title}
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span
          class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-ui font-semibold text-white"
          style={{ background: '#006a6a' }}
        >
          {course().category}
        </span>
        <span
          class="absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-ui font-medium"
          style={{ background: 'white', color: levelColor() }}
        >
          {course().level}
        </span>
      </div>

      {/* Body */}
      <div class="flex flex-col flex-1 p-5 gap-3">
        <div class="flex items-center gap-1.5">
          <div class="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                class="material-symbols-outlined"
                style={{
                  'font-size': '14px',
                  color: i < Math.floor(course().rating) ? '#f59e0b' : '#c1c7ce',
                  'font-variation-settings': "'FILL' 1",
                }}
              >
                star
              </span>
            ))}
          </div>
          <span class="text-xs font-ui font-semibold" style={{ color: '#42474f' }}>
            {course().rating}
          </span>
          <span class="text-xs font-ui" style={{ color: '#727780' }}>
            ({course().students.toLocaleString()})
          </span>
        </div>

        <h3
          class="font-serif font-semibold text-base leading-snug line-clamp-2 transition-colors group-hover:text-[#006a6a]"
          style={{ color: '#00355f' }}
        >
          {course().title}
        </h3>

        <p class="text-sm font-body line-clamp-2 flex-1" style={{ color: '#42474f' }}>
          {course().description}
        </p>

        <div class="flex items-center gap-3 text-xs font-ui" style={{ color: '#727780' }}>
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined" style={{ 'font-size': '14px' }}>person</span>
            {course().instructor}
          </span>
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined" style={{ 'font-size': '14px' }}>schedule</span>
            {course().duration}
          </span>
        </div>

        {/* Progress bar */}
        {props.showProgress && course().progress !== undefined && (
          <div class="space-y-1">
            <div class="flex justify-between text-xs font-ui" style={{ color: '#42474f' }}>
              <span>Progress</span>
              <span class="font-semibold">{course().progress}%</span>
            </div>
            <div class="w-full h-1.5 rounded-full overflow-hidden" style={{ background: '#e2e2e5' }}>
              <div
                class="h-full rounded-full transition-all duration-700"
                style={{ width: `${course().progress}%`, background: '#006a6a' }}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div class="flex items-center justify-between pt-1 border-t" style={{ 'border-color': '#e2e2e5' }}>
          <span class="font-ui font-bold text-lg" style={{ color: '#00355f' }}>
            ${course().price.toFixed(2)}
          </span>
          <div class="flex gap-2">
            <A
              href={`/course/${course().id}`}
              class="px-3 py-1.5 rounded-lg text-xs font-ui font-medium border transition-all duration-200 hover:bg-[#f3f3f6]"
              style={{ color: '#00355f', 'border-color': '#00355f' }}
            >
              Details
            </A>
            <button
              onClick={addToCart}
              class="px-3 py-1.5 rounded-lg text-xs font-ui font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: '#00355f' }}
            >
              Enroll
            </button>
          </div>
        </div>
      </div>
    </Motion.article>
  )
}
