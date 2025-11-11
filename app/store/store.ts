import { configureStore, type ThunkAction, type Action } from "@reduxjs/toolkit";
import sessionReducer from "./sessionSlice";

export interface RootState {
    session: any;
}

export function makeStore(preloadedState?: Partial<RootState>) {
    return configureStore({
        reducer: {
            session: sessionReducer,
        },
        preloadedState,
    });
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
export type AppThunk<ReturnType = void> = ThunkAction<
    ReturnType,
    RootState,
    unknown,
    Action<string>
>;
