'use client'
import { Provider as ReduxProvider } from 'react-redux'
import { makeStore, AppStore } from './store'
import type { SessionType } from './sessionSlice'
import { useMemo } from 'react'

export default function StoreProvider({
  children,
  initialSession,
}: {
  children: React.ReactNode
  initialSession?: SessionType | null
}) {

  const store = useMemo<AppStore>(() => {
    const preloadedState = initialSession
      ? { session: { value: initialSession } }
      : undefined
    return makeStore(preloadedState)
  }, [initialSession])

  return <ReduxProvider store={store}>{children}</ReduxProvider>
}
