'use client'
import SplashCursor from '../components/SplashCursor'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <SplashCursor />
      <h1 style={{ color: 'white', fontFamily: 'sans-serif', fontSize: '3rem', userSelect: 'none' }}>
        Move your cursor
      </h1>
    </main>
  )
}
