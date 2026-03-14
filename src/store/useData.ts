import { create } from "zustand";
import { persist } from "zustand/middleware";


type TrackData = {
    text: string
    hours: number
}

type AllTrackerData = {
    datas: TrackData[]
    addData: (data: TrackData) => void
    cleardata:()=>void
}

export const useData = create<AllTrackerData>()(
    persist(
        (set) => ({
            datas: [],

            addData: (data) => set((state) => ({ datas: [...state.datas, data] })),

            cleardata:()=>set({datas:[]}),

        }),
        {
            name: "transaction-storage", // localStorage key
        }
    )
)

