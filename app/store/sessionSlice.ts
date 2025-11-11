// src/store/sessionSlice.ts
import { authClient } from '@/lib/auth-client'
import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'

export type SessionUser = {
    id: string
    name?: string | null
    email?: string | null
    image?: string | null
    role?: string | null
}

export type SessionType = {
    session: {
        id: string
        userId: string
        createdAt: Date
        updatedAt: Date
        expiresAt: Date
        token: string
        ipAddress?: string | null
        userAgent?: string | null
    }
    user: SessionUser
} | null

type SessionState = {
    value: SessionType
}

const initialState: SessionState = { value: null }

export const sessionSlice = createSlice({
    name: 'session',
    initialState,
    reducers: {
        setSession(state, action: PayloadAction<SessionType>) {
            state.value = action.payload
        },
        clearSession(state) {
            state.value = null
        },
    },
})

export const { setSession, clearSession } = sessionSlice.actions
export default sessionSlice.reducer

export const logout = createAsyncThunk('session/logout', async (_, { dispatch }) => {
    await authClient.signOut()
    dispatch(clearSession())
})
