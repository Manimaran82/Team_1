import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = window.localStorage.getItem('jslearn_user')
    return storedUser ? JSON.parse(storedUser) : null
  })
  const [otp, setOtp] = useState(() => window.localStorage.getItem('jslearn_otp') || '')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = window.localStorage.getItem('jslearn_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('jslearn_user', JSON.stringify(user))
    } else {
      window.localStorage.removeItem('jslearn_user')
    }
  }, [user])

  useEffect(() => {
    if (otp) {
      window.localStorage.setItem('jslearn_otp', otp)
    } else {
      window.localStorage.removeItem('jslearn_otp')
    }
  }, [otp])

  const registerUser = (fullName, email, password) => {
    const newUser = {
      fullName,
      email,
      password,
      isVerified: false,
      completedTopics: [],
      bookmarks: [],
      recentActivity: ['Account created'],
    }
    setUser(newUser)
    return newUser
  }

  const storeOtp = (code) => {
    setOtp(code)
  }

  const verifyOtp = (enteredOtp) => {
    if (enteredOtp === otp) {
      setUser((prev) => (prev ? { ...prev, isVerified: true, recentActivity: ['Verified account'] } : prev))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setOtp('')
  }

  const toggleBookmark = (topicId) => {
    setUser((prev) => {
      if (!prev) return prev
      const bookmarks = prev.bookmarks.includes(topicId)
        ? prev.bookmarks.filter((item) => item !== topicId)
        : [...prev.bookmarks, topicId]
      return { ...prev, bookmarks }
    })
  }

  const markTopicComplete = (topicId) => {
    setUser((prev) => {
      if (!prev) return prev
      if (prev.completedTopics.includes(topicId)) return prev
      return {
        ...prev,
        completedTopics: [...prev.completedTopics, topicId],
        recentActivity: [`Completed topic ${topicId}`],
      }
    })
  }

  const value = useMemo(
    () => ({
      user,
      otp,
      loading,
      registerUser,
      storeOtp,
      verifyOtp,
      logout,
      toggleBookmark,
      markTopicComplete,
    }),
    [user, otp, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
