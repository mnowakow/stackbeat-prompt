import { create } from 'zustand';

interface CodeStore {
    code: string;
    setCode: (code: string) => void;
    getCode: () => string;
}

export const useCodeStore = create<CodeStore>((set, get) => ({
    code: '',
    setCode: (code) => set({ code }),
    getCode: () => get().code,
}));