import { create } from 'zustand';

interface WorkerStore {
    worker: AudioWorkletNode | null;
    getWorker: () => AudioWorkletNode | null;
    setWorker: (worker: AudioWorkletNode) => void;
    removeWorker: () => void;
}

export const useWorkerStore = create<WorkerStore>((set, get) => ({
    worker: null,
    
    getWorker: () => {
        return get().worker;
    },
    
    setWorker: (worker: AudioWorkletNode) => {
        set({ worker });
    },
    
    removeWorker: () => {
        set({ worker: null });
    },
}));
