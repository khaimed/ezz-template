import { A } from '@solidjs/router'
import { ParentProps } from 'solid-js'
import { Motion } from 'solid-motionone'

interface SidebarProps {
  variant?: 'student' | 'admin' | 'instructor'
  activeItem?: string
}

export default function Sidebar(props: SidebarProps) {
  const isAdmin = () => props.variant === 'admin'

  const studentLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: 'dashboard', fill: true },
    { href: '/catalog', label: 'My Courses', icon: 'school', fill: false },
    { href: '#', label: 'Assignments', icon: 'assignment', fill: false },
    { href: '#', label: 'Grades', icon: 'grade', fill: false },
    { href: '#', label: 'Messages', icon: 'mail', fill: false },
  ]

  const adminLinks = [
    { href: '/admin', label: 'Dashboard', icon: 'dashboard', fill: true },
    { href: '/catalog', label: 'Courses', icon: 'menu_book', fill: false },
    { href: '#', label: 'Students', icon: 'group', fill: false },
    { href: '#', label: 'Instructors', icon: 'person_raised_hand', fill: false },
    { href: '#', label: 'Payouts', icon: 'payments', fill: false },
    { href: '#', label: 'Reports', icon: 'analytics', fill: false },
  ]

  const links = isAdmin() ? adminLinks : studentLinks
  const activeHref = isAdmin() ? '/admin' : '/dashboard'

  return (
    <nav class="hidden md:flex flex-col h-screen w-64 p-4 space-y-2 bg-surface-container-low dark:bg-inverse-surface border-r border-outline-variant dark:border-outline left-0 sticky z-40 shrink-0">
      {/* Header */}
      <div class="flex items-center gap-4 px-2 py-4 mb-4">
        <div class="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-outline-variant bg-primary flex items-center justify-center">
          <span class="text-on-primary font-headline-lg font-bold text-[20px]">E</span>
        </div>
        <div class="flex flex-col min-w-0">
          <span class="font-headline-lg font-bold text-primary dark:text-primary-fixed truncate" style={{ 'font-size': '1.25rem', 'line-height': '1.5rem' }}>
            EzzamzamiHighSchool
          </span>
          <span class="font-label-md text-label-md text-on-surface-variant truncate">
            {isAdmin() ? 'Admin Portal' : 'Student Portal'}
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <div class="flex-1 overflow-y-auto space-y-1">
        {links.map((link, i) => {
          const isActive = link.href === activeHref
          return (
            <Motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <A
                href={link.href}
                class={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'text-primary dark:text-primary-fixed font-bold bg-secondary-container dark:bg-secondary-fixed-dim/20 translate-x-1'
                    : 'text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-highest dark:hover:bg-surface-variant/10'
                }`}
              >
                <span
                  class="material-symbols-outlined"
                  style={{ 'font-variation-settings': isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {link.icon}
                </span>
                <span class="font-label-md text-label-md">{link.label}</span>
              </A>
            </Motion.div>
          )
        })}
      </div>

      {/* Footer */}
      <div class="pt-4 border-t border-outline-variant dark:border-outline space-y-2">
        <button class="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-full hover:bg-on-primary-fixed-variant transition-colors font-label-md text-label-md">
          <span class="material-symbols-outlined text-[18px]">workspace_premium</span>
          Upgrade Plan
        </button>
        <div class="flex flex-col space-y-1 mt-2">
          <A href="#" class="flex items-center gap-3 px-4 py-2 text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-highest dark:hover:bg-surface-variant/10 rounded-lg transition-all">
            <span class="material-symbols-outlined text-[20px]">settings</span>
            <span class="font-label-md text-label-md">Settings</span>
          </A>
          <A href="/auth" class="flex items-center gap-3 px-4 py-2 text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-highest dark:hover:bg-surface-variant/10 rounded-lg transition-all">
            <span class="material-symbols-outlined text-[20px]">logout</span>
            <span class="font-label-md text-label-md">Logout</span>
          </A>
        </div>
      </div>
    </nav>
  )
}
