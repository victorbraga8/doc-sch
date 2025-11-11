'use client'

import { Provider as ReduxProvider } from 'react-redux'
import { store } from './store'
import { useEffect } from 'react'
import { setSession } from './sessionSlice'
import type { SessionType } from './sessionSlice'

export default function StoreProvider({
  children,
  initialSession,
}: {
  children: React.ReactNode
  initialSession?: SessionType | null
}) {
  useEffect(() => {
    if (initialSession) {
      store.dispatch(setSession(initialSession as SessionType))
    }
  }, [initialSession])

  return <ReduxProvider store={store}>{children}</ReduxProvider>
}
