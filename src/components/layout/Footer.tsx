import { A } from '@solidjs/router'

export default function Footer() {
  return (
    <footer class="bg-surface-container-highest dark:bg-on-primary-fixed-variant border-t border-outline-variant dark:border-outline">
      <div class="w-full py-12 px-margin-desktop max-md:px-margin-mobile max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="font-headline-lg text-headline-lg font-bold text-primary dark:text-primary-fixed tracking-tight">
          EzzamzamiHighSchool
        </div>
        <nav class="flex flex-wrap justify-center gap-6 md:gap-8">
          {['Privacy Policy', 'Terms of Service', 'Accessibility', 'Help Center'].map(item => (
            <A href="#" class="text-on-surface-variant dark:text-surface-variant font-label-sm text-label-sm hover:text-primary dark:hover:text-primary-fixed transition-colors">
              {item}
            </A>
          ))}
        </nav>
        <div class="text-on-surface-variant dark:text-surface-variant font-body-md text-body-md text-center md:text-right">
          © 2024 EzzamzamiHighSchool. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
