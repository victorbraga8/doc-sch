import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import { redirect } from 'next/navigation'

export type SessionUser = {
    id: string
    name?: string | null
    email?: string | null
    image?: string | null
    role?: string | null
    createdAt?: string | Date | null
    updatedAt?: string | Date | null
    expiresAt?: string | Date | null
}

export type SessionType = {
    session: {
        id: string
        userId: string
        createdAt?: string | Date | null
        updatedAt?: string | Date | null
        expiresAt?: string | Date | null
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

export const logout = () => (dispatch: any) => {
    dispatch(clearSession());
    redirect("/authentication");
};


