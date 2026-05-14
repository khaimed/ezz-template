import { createSignal, onMount } from 'solid-js'
import { useNavigate, A } from '@solidjs/router'
import { Motion } from 'solid-motionone'
import gsap from 'gsap'

export default function Auth() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = createSignal<'login' | 'register'>('login')
  const [show2FA, setShow2FA] = createSignal(false)
  const [loading, setLoading] = createSignal(false)
  const [codes, setCodes] = createSignal(['', '', '', '', '', ''])

  let modalRef!: HTMLDivElement

  onMount(() => {
    gsap.fromTo(
      modalRef,
      { opacity: 0, scale: 0.94, y: 24 },
      { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: 'back.out(1.4)' }
    )
  })

  const handleSignIn = (e: Event) => {
    e.preventDefault()
    if (!show2FA()) {
      setLoading(true)
      setTimeout(() => { setLoading(false); setShow2FA(true) }, 1000)
    } else {
      setLoading(true)
      setTimeout(() => navigate('/dashboard'), 900)
    }
  }

  const handleCodeInput = (i: number, val: string) => {
    const updated = [...codes()]
    updated[i] = val.slice(-1)
    setCodes(updated)
    if (val && i < 5) {
      const next = document.getElementById(`otp-${i + 1}`) as HTMLInputElement
      next?.focus()
    }
  }

  return (
    <div class="bg-surface text-on-surface antialiased min-h-screen flex items-center justify-center relative font-body-md text-body-md overflow-hidden">
      {/* Background */}
      <div class="absolute inset-0 z-0">
        <img
          class="w-full h-full object-cover object-center opacity-40"
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&h=900&fit=crop"
          alt="University library"
        />
        <div class="absolute inset-0 bg-surface/80 backdrop-blur-sm mix-blend-overlay" />
        <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent mix-blend-multiply" />
      </div>

      {/* Modal */}
      <div
        ref={modalRef}
        class="relative z-10 w-full max-w-4xl mx-4 md:mx-auto flex flex-col md:flex-row bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden border border-outline-variant"
      >
        {/* Left — Login */}
        <div class="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-outline-variant bg-surface-container-lowest relative">
          {!show2FA() ? (
            <>
              <div class="mb-8">
                <h1 class="font-headline-lg text-headline-lg text-primary mb-2">Welcome Back</h1>
                <p class="font-body-md text-body-md text-on-surface-variant">Sign in to access your academic portal.</p>
              </div>

              {/* Tabs */}
              <div class="flex border-b border-outline-variant mb-6">
                <button
                  onClick={() => setActiveTab('login')}
                  class={`flex-1 pb-2 font-label-md text-label-md font-bold text-center transition-colors ${
                    activeTab() === 'login'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setActiveTab('register')}
                  class={`flex-1 pb-2 font-label-md text-label-md text-center transition-colors ${
                    activeTab() === 'register'
                      ? 'text-primary border-b-2 border-primary font-bold'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  Register
                </button>
              </div>

              <form class="space-y-4" onSubmit={handleSignIn}>
                {activeTab() === 'register' && (
                  <div>
                    <label class="block font-label-sm text-label-sm text-on-surface-variant mb-1">Full Name</label>
                    <input
                      class="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-md text-body-md text-on-surface placeholder:text-outline"
                      placeholder="Jane Doe" type="text" required
                    />
                  </div>
                )}

                <div>
                  <label class="block font-label-sm text-label-sm text-on-surface-variant mb-1">Email Address</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-outline">
                      <span class="material-symbols-outlined" style={{ 'font-size': '20px' }}>mail</span>
                    </span>
                    <input
                      class="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-md text-body-md text-on-surface placeholder:text-outline"
                      placeholder="student@ezzamzami.edu" type="email" required
                    />
                  </div>
                </div>

                <div>
                  <label class="block font-label-sm text-label-sm text-on-surface-variant mb-1">Password</label>
                  <div class="relative">
                    <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-outline">
                      <span class="material-symbols-outlined" style={{ 'font-size': '20px' }}>lock</span>
                    </span>
                    <input
                      class="w-full pl-10 pr-10 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-body-md text-body-md text-on-surface placeholder:text-outline"
                      placeholder="••••••••" type="password" required
                    />
                    <button class="absolute inset-y-0 right-0 flex items-center pr-3 text-outline hover:text-primary transition-colors" type="button">
                      <span class="material-symbols-outlined" style={{ 'font-size': '20px' }}>visibility_off</span>
                    </button>
                  </div>
                </div>

                {activeTab() === 'login' && (
                  <div class="flex items-center justify-between mt-2">
                    <label class="flex items-center space-x-2 cursor-pointer">
                      <input class="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 bg-surface-container-lowest" type="checkbox" />
                      <span class="font-label-sm text-label-sm text-on-surface-variant">Remember me</span>
                    </label>
                    <a href="#" class="font-label-sm text-label-sm text-primary hover:underline">Forgot Password?</a>
                  </div>
                )}

                <button
                  class="w-full mt-6 bg-primary text-on-primary py-3 rounded font-label-md text-label-md font-bold hover:bg-on-primary-fixed-variant transition-colors shadow-sm flex items-center justify-center gap-2"
                  type="submit"
                  disabled={loading()}
                >
                  {loading() ? (
                    <div class="w-4 h-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin" />
                  ) : (activeTab() === 'login' ? 'Sign In' : 'Create Account')}
                </button>

                <button
                  class="w-full mt-3 bg-transparent border border-outline-variant text-primary py-3 rounded font-label-md text-label-md font-bold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2"
                  type="button"
                >
                  <span class="material-symbols-outlined" style={{ 'font-size': '20px' }}>school</span>
                  Sign in with Institution SSO
                </button>
              </form>
            </>
          ) : (
            <Motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div class="mb-6">
                <h1 class="font-headline-lg text-headline-lg text-primary mb-2">Verify Your Identity</h1>
                <p class="font-body-md text-body-md text-on-surface-variant">Enter the code sent to your email to continue.</p>
              </div>
              <form class="space-y-6" onSubmit={handleSignIn}>
                <div class="flex justify-between gap-2 max-w-xs">
                  {codes().map((digit, i) => (
                    <input
                      id={`otp-${i}`}
                      class="w-12 h-14 text-center text-xl font-bold bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-on-surface"
                      maxLength={1}
                      placeholder="•"
                      type="text"
                      value={digit}
                      onInput={e => handleCodeInput(i, e.currentTarget.value)}
                    />
                  ))}
                </div>
                <div class="flex flex-col gap-3 max-w-xs mt-8">
                  <button
                    class="w-full bg-primary text-on-primary py-3 rounded font-label-md text-label-md font-bold hover:bg-on-primary-fixed-variant transition-colors shadow-sm flex items-center justify-center"
                    type="submit"
                  >
                    {loading() ? <div class="w-4 h-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin" /> : 'Verify Code'}
                  </button>
                  <button
                    class="w-full bg-transparent text-primary py-3 rounded font-label-md text-label-md font-bold hover:bg-primary/5 transition-colors"
                    type="button"
                  >
                    Resend Code
                  </button>
                </div>
              </form>
              <div class="mt-6">
                <p class="font-label-sm text-label-sm text-outline">
                  Having trouble?{' '}
                  <button class="text-primary hover:underline" onClick={() => setShow2FA(false)}>Go back</button>
                </p>
              </div>
            </Motion.div>
          )}
        </div>

        {/* Right — 2FA Panel */}
        <div class="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-surface-container-low relative">
          <div class="absolute top-8 right-8 text-primary opacity-20">
            <span class="material-symbols-outlined" style={{ 'font-size': '120px', 'font-variation-settings': "'FILL' 1" }}>
              shield_locked
            </span>
          </div>
          <div class="relative z-10 mb-8">
            <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
              <span class="material-symbols-outlined" style={{ 'font-variation-settings': "'FILL' 1" }}>verified_user</span>
            </div>
            <h2 class="font-headline-lg text-headline-lg text-primary mb-2">Two-Factor Authentication</h2>
            <p class="font-body-md text-body-md text-on-surface-variant">
              We've sent a 6-digit verification code to your registered device. Enter it below to proceed.
            </p>
          </div>

          <div class="relative z-10 space-y-4">
            {[
              { icon: 'security', label: 'End-to-end encrypted authentication' },
              { icon: 'verified', label: 'Accredited institution access controls' },
              { icon: 'lock', label: 'Session expires automatically for security' },
            ].map(item => (
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-primary text-[18px]">{item.icon}</span>
                </div>
                <span class="font-body-md text-body-md text-on-surface-variant">{item.label}</span>
              </div>
            ))}
          </div>

          <div class="mt-8 text-center relative z-10">
            <p class="font-label-sm text-label-sm text-outline">
              Having trouble?{' '}
              <a href="#" class="text-primary hover:underline">Contact IT Support</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
