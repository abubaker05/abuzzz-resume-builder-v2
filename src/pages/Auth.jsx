import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Auth({ navigate }) {

  const [isLogin, setIsLogin] = useState(true)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  // ─────────────────────────────────────────────
  // REGISTER
  // ─────────────────────────────────────────────
  const handleRegister = async () => {

    try {

      setLoading(true)
      setMessage('')

      const { error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {

        setMessage(error.message)

      } else {

        setMessage(
          'Account created successfully! Please check your email and login.'
        )

        setIsLogin(true)
      }

    } catch (err) {

      setMessage('Something went wrong.')

    } finally {

      setLoading(false)
    }
  }

  // ─────────────────────────────────────────────
  // LOGIN
  // ─────────────────────────────────────────────
  const handleLogin = async () => {

    try {

      setLoading(true)
      setMessage('')

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {

        setMessage(error.message)

      } else {

        setMessage('Login successful! Redirecting...')

        // Redirect to builder
        setTimeout(() => {
          navigate('landing')
        }, 1000)
      }

    } catch (err) {

      setMessage('Something went wrong.')

    } finally {

      setLoading(false)
    }
  }

  // ─────────────────────────────────────────────
  // SUBMIT
  // ─────────────────────────────────────────────
  const handleSubmit = (e) => {

    e.preventDefault()

    if (isLogin) {
      handleLogin()
    } else {
      handleRegister()
    }
  }

  return (

    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-5">

      <div
        className="
          w-full max-w-md
          bg-[#14141e]
          border border-white/10
          rounded-2xl
          p-8
        "
      >

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Abuzzz Resume Builder 🚀
        </h1>

        <p className="text-white/50 text-sm text-center mb-8">

          {isLogin
            ? 'Login to continue building resumes'
            : 'Create your free account'}

        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* EMAIL */}
          <div>

            <label className="block text-sm text-white/70 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="
                w-full
                bg-[#0f0f17]
                border border-white/10
                rounded-lg
                px-4 py-3
                text-white
                outline-none
                focus:border-[#6c63ff]
              "
            />

          </div>

          {/* PASSWORD */}
          <div>

            <label className="block text-sm text-white/70 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="
                w-full
                bg-[#0f0f17]
                border border-white/10
                rounded-lg
                px-4 py-3
                text-white
                outline-none
                focus:border-[#6c63ff]
              "
            />

          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-[#6c63ff]
              hover:bg-[#5b52f0]
              transition
              rounded-lg
              py-3
              text-white
              font-semibold
            "
          >

            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Login'
                : 'Create Account'}

          </button>

        </form>

        {/* MESSAGE */}
        {message && (

          <p className="text-center text-sm text-white/60 mt-5">
            {message}
          </p>

        )}

        {/* TOGGLE */}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="
            w-full mt-6
            text-sm text-[#6c63ff]
            hover:underline
          "
        >

          {isLogin
            ? "Don't have an account? Register"
            : 'Already have an account? Login'}

        </button>

      </div>

    </div>
  )
}
