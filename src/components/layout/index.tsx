import Navbar from '@/components/navbar'
import type { PropsWithChildren } from 'react'

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Navbar />
      <main style={{ marginTop: '20px' }}>{children}</main>
    </div>
  )
}
