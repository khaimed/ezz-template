import { createSignal, onMount } from 'solid-js'
import { A } from '@solidjs/router'
import gsap from 'gsap'
import { useApp } from '../../store/app'

export default function Navbar() {
  const { darkMode, toggleDarkMode, cartCount } = useApp()
  let navRef!: HTMLElement

  onMount(() => {
    gsap.fromTo(navRef, { y: -64, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
  })

  return (
    <header
      ref={navRef}
      class="bg-surface dark:bg-on-primary-fixed-variant border-b border-outline-variant dark:border-outline top-0 sticky z-50"
    >
      <div class="flex justify-between items-center w-full px-margin-desktop max-md:px-margin-mobile py-4 max-w-container-max mx-auto">
        {/* Brand */}
        <A href="/" class="text-headline-lg font-headline-lg font-bold text-primary dark:text-primary-fixed-dim tracking-tight">
          EzzamzamiHighSchool
        </A>

        {/* Desktop Nav */}
        <nav class="hidden md:flex gap-gutter items-center">
          <A href="/catalog" class="text-on-surface-variant dark:text-surface-variant font-label-md text-label-md hover:text-primary dark:hover:text-primary-fixed-dim transition-colors">
            Catalog
          </A>
          <A href="/#about" class="text-on-surface-variant dark:text-surface-variant font-label-md text-label-md hover:text-primary transition-colors">
            About
          </A>
          <A href="/#contact" class="text-on-surface-variant dark:text-surface-variant font-label-md text-label-md hover:text-primary transition-colors">
            Contact
          </A>
        </nav>

        {/* Actions */}
        <div class="flex items-center gap-4">
          <button
            aria-label="shopping_cart"
            class="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center relative"
            onClick={() => {}}
          >
            <span class="material-symbols-outlined text-[24px]">shopping_cart</span>
            {cartCount() > 0 && (
              <span class="absolute -top-1 -right-1 w-4 h-4 bg-error text-on-error text-[10px] rounded-full flex items-center justify-center font-bold">
                {cartCount()}
              </span>
            )}
          </button>
          <button
            aria-label="dark_mode"
            onClick={toggleDarkMode}
            class="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
          >
            <span class="material-symbols-outlined text-[24px]">{darkMode() ? 'light_mode' : 'dark_mode'}</span>
          </button>
          <button
            aria-label="language"
            class="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center hidden sm:flex"
          >
            <span class="material-symbols-outlined text-[24px]">language</span>
          </button>
          <A href="/auth" class="w-10 h-10 rounded-full overflow-hidden border border-outline-variant ml-2 shrink-0">
            <img
              alt="User profile"
              class="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
            />
          </A>
        </div>
      </div>
    </header>
  )
}
