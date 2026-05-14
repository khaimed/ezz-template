import { onMount } from 'solid-js'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Sidebar from '../components/layout/Sidebar'
import Footer from '../components/layout/Footer'

gsap.registerPlugin(ScrollTrigger)

const PAYOUTS = [
  { name: 'Sarah Jenkins', amount: '$1,250.00', date: 'Oct 24, 2023', avatarBg: 'bg-tertiary-container',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop&crop=face' },
  { name: 'David Chen', amount: '$840.00', date: 'Oct 22, 2023', avatarBg: 'bg-secondary-container',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
  { name: 'Maria Lopez', amount: '$2,100.00', date: 'Oct 19, 2023', avatarBg: 'bg-primary-container',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face' },
]

const BAR_MONTHS = [
  { label: 'Jan', h: '40%', val: '120', primary: false },
  { label: 'Feb', h: '55%', val: '165', primary: false },
  { label: 'Mar', h: '35%', val: '105', primary: false },
  { label: 'Apr', h: '80%', val: '240', primary: true },
  { label: 'May', h: '65%', val: '195', primary: false },
]

export default function AdminDashboard() {
  let statsRef!: HTMLElement

  onMount(() => {
    gsap.fromTo('.admin-page-header', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.1 })
    gsap.fromTo('.admin-stat-card',
      { opacity: 0, y: 28, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(1.5)',
        scrollTrigger: { trigger: statsRef, start: 'top 82%', once: true },
      }
    )
    gsap.fromTo('.signup-bar',
      { scaleY: 0, transformOrigin: 'bottom' },
      {
        scaleY: 1, stagger: 0.08, duration: 0.55, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: '.charts-section', start: 'top 82%', once: true },
      }
    )
    gsap.fromTo('.payout-row',
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out',
        scrollTrigger: { trigger: '.payouts-section', start: 'top 85%', once: true },
      }
    )
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  })

  return (
    <div class="bg-background text-on-background font-body-md antialiased flex h-screen overflow-hidden">
      <Sidebar variant="admin" />

      <main class="flex-1 flex flex-col h-full overflow-hidden bg-surface">
        {/* Mobile header */}
        <header class="bg-surface border-b border-outline-variant top-0 sticky z-50 md:hidden">
          <div class="flex justify-between items-center w-full px-4 py-4">
            <div class="flex items-center space-x-2">
              <span class="material-symbols-outlined text-primary cursor-pointer">menu</span>
              <span class="font-headline-lg text-headline-lg font-bold text-primary text-xl">Admin</span>
            </div>
            <div class="flex items-center space-x-4">
              <button class="text-on-surface-variant hover:text-primary transition-colors">
                <span class="material-symbols-outlined">search</span>
              </button>
              <div class="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
                <img alt="User" class="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face" />
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable */}
        <div class="flex-1 overflow-y-auto p-margin-mobile md:p-margin-desktop">
          <div class="max-w-container-max mx-auto space-y-gutter">
            {/* Page Header */}
            <div class="admin-page-header flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
              <div>
                <h2 class="font-headline-xl text-headline-xl font-bold text-on-surface">Overview</h2>
                <p class="font-body-md text-body-md text-on-surface-variant mt-1">Platform-wide statistics and performance metrics.</p>
              </div>
              <div class="mt-4 md:mt-0 flex space-x-3">
                <button class="px-4 py-2 border border-outline-variant rounded font-label-md text-label-md text-on-surface hover:bg-surface-container-low transition-colors flex items-center space-x-2">
                  <span class="material-symbols-outlined text-[18px]">download</span>
                  <span>Export Report</span>
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div ref={statsRef!} class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-base">
              {[
                { label: 'Total Revenue', value: '$124,500', icon: 'account_balance_wallet', iconColor: 'text-secondary', trend: '+12.5% from last month', trendColor: 'text-secondary' },
                { label: 'Total Students', value: '8,432', icon: 'groups', iconColor: 'text-primary-container', trend: '+4.2% from last month', trendColor: 'text-secondary' },
                { label: 'Active Courses', value: '145', icon: 'library_books', iconColor: 'text-tertiary', trend: 'No change', trendColor: 'text-on-surface-variant', trendIcon: 'horizontal_rule' },
                { label: 'Total Instructors', value: '62', icon: 'person_check', iconColor: 'text-secondary', trend: '+2 new this month', trendColor: 'text-secondary' },
              ].map((stat, i) => (
                <Motion.div
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  class="admin-stat-card bg-surface-container-lowest p-6 rounded-xl border border-surface-container-highest flex flex-col justify-between h-32 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div class="flex justify-between items-start">
                    <p class="font-label-md text-label-md text-on-surface-variant">{stat.label}</p>
                    <span class={`material-symbols-outlined ${stat.iconColor} text-[20px]`}>{stat.icon}</span>
                  </div>
                  <div>
                    <p class="font-headline-lg text-headline-lg font-bold text-primary">{stat.value}</p>
                    <p class={`font-label-sm text-label-sm ${stat.trendColor} flex items-center`}>
                      <span class="material-symbols-outlined text-[14px] mr-1">{stat.trendIcon ?? 'arrow_upward'}</span>
                      {stat.trend}
                    </p>
                  </div>
                </Motion.div>
              ))}
            </div>

            {/* Charts */}
            <div class="charts-section grid grid-cols-1 lg:grid-cols-3 gap-base mt-gutter">
              {/* Revenue Chart */}
              <div class="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-highest lg:col-span-2 flex flex-col">
                <div class="flex justify-between items-center mb-6">
                  <h3 class="font-headline-lg-mobile text-headline-lg-mobile font-semibold text-on-surface">Revenue by Category</h3>
                  <select class="bg-surface-container-low border border-outline-variant text-on-surface text-label-md font-label-md rounded px-3 py-1 focus:border-primary focus:ring-1 focus:ring-primary outline-none">
                    <option>Last 6 Months</option>
                    <option>This Year</option>
                  </select>
                </div>
                <div class="flex-1 bg-surface-container-low rounded flex items-center justify-center min-h-[300px] border border-dashed border-outline-variant relative overflow-hidden">
                  <div class="absolute inset-0 bg-gradient-to-tr from-surface-container-lowest to-surface-container-low opacity-50" />
                  <svg class="w-full h-full p-4" viewBox="0 0 400 200" preserveAspectRatio="none">
                    <path class="text-primary opacity-30" d="M0,180 Q50,150 100,160 T200,120 T300,90 T400,40" fill="none" stroke="currentColor" stroke-width="2" />
                    <path class="text-secondary opacity-50" d="M0,190 Q50,180 100,150 T200,140 T300,110 T400,80" fill="none" stroke="currentColor" stroke-width="2" />
                    <path class="text-primary" d="M0,170 Q40,120 120,130 T220,80 T320,60 T400,20" fill="none" stroke="currentColor" stroke-width="3" />
                  </svg>
                  <div class="absolute bottom-4 right-4 flex space-x-4">
                    <div class="flex items-center space-x-1">
                      <div class="w-2 h-2 rounded-full bg-primary" />
                      <span class="text-label-sm font-label-sm text-on-surface-variant">Technology</span>
                    </div>
                    <div class="flex items-center space-x-1">
                      <div class="w-2 h-2 rounded-full bg-secondary opacity-50" />
                      <span class="text-label-sm font-label-sm text-on-surface-variant">Business</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bar Chart */}
              <div class="bg-surface-container-lowest p-6 rounded-xl border border-surface-container-highest flex flex-col">
                <div class="flex justify-between items-center mb-6">
                  <h3 class="font-headline-lg-mobile text-headline-lg-mobile font-semibold text-on-surface">New Sign-ups</h3>
                </div>
                <div class="flex-1 flex items-end justify-between space-x-2 pt-8">
                  {BAR_MONTHS.map(bar => (
                    <div
                      class={`signup-bar w-full rounded-t transition-colors relative group ${bar.primary ? 'bg-primary shadow-[0_4px_20px_rgba(0,0,0,0.05)]' : 'bg-primary-fixed-dim/30 hover:bg-primary-fixed-dim/50'}`}
                      style={{ height: bar.h }}
                    >
                      <div class={`absolute -top-6 left-1/2 -translate-x-1/2 text-label-sm font-label-sm ${bar.primary ? 'text-primary font-bold' : 'text-on-surface opacity-0 group-hover:opacity-100'} transition-opacity`}>
                        {bar.val}
                      </div>
                      <div class={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-label-sm font-label-sm text-on-surface-variant ${bar.primary ? 'font-bold' : ''}`}>
                        {bar.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div class="h-8 mt-2 border-t border-outline-variant/30" />
              </div>
            </div>

            {/* Payouts Table */}
            <div class="payouts-section mt-gutter bg-surface-container-lowest rounded-xl border border-surface-container-highest overflow-hidden">
              <div class="p-6 border-b border-surface-container-highest flex justify-between items-center">
                <h3 class="font-headline-lg-mobile text-headline-lg-mobile font-semibold text-on-surface">Pending Payouts</h3>
                <a href="#" class="font-label-md text-label-md text-primary hover:underline">View All</a>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                      <th class="px-6 py-4 font-semibold">Instructor</th>
                      <th class="px-6 py-4 font-semibold">Amount</th>
                      <th class="px-6 py-4 font-semibold">Date Requested</th>
                      <th class="px-6 py-4 font-semibold">Status</th>
                      <th class="px-6 py-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-surface-container-highest font-body-md text-body-md">
                    {PAYOUTS.map(row => (
                      <tr class="payout-row hover:bg-surface-bright transition-colors group opacity-0">
                        <td class="px-6 py-4">
                          <div class="flex items-center space-x-3">
                            <div class={`w-8 h-8 rounded-full ${row.avatarBg} overflow-hidden`}>
                              <img alt={row.name} class="w-full h-full object-cover" src={row.avatar} />
                            </div>
                            <span class="text-on-surface font-medium">{row.name}</span>
                          </div>
                        </td>
                        <td class="px-6 py-4 text-on-surface font-medium">{row.amount}</td>
                        <td class="px-6 py-4 text-on-surface-variant">{row.date}</td>
                        <td class="px-6 py-4">
                          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-tertiary-fixed text-on-tertiary-fixed-variant">
                            Pending
                          </span>
                        </td>
                        <td class="px-6 py-4 text-right">
                          <button class="text-primary hover:text-on-primary-fixed-variant font-label-md text-label-md opacity-0 group-hover:opacity-100 transition-opacity">
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </main>
    </div>
  )
}
