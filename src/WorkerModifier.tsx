import React, {useState } from 'react';
import { useWorkerStore } from './store/WorkerStore';
import { WorkerType, type Message } from './Types';

interface WorkerModifierProps {
    onChange?: (value: number) => void;
}

const WorkerModifier: React.FC<WorkerModifierProps> = ({ onChange }) => {
    const [value, setValue] = useState<number>(6);
    const getWorker = useWorkerStore.getState().getWorker;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = parseInt(e.target.value, 10);
        if (!isNaN(newValue)) {
            setValue(newValue);
            onChange?.(newValue);

            getWorker()?.port.postMessage({ type: WorkerType.UpdateProcessInt, value: newValue } as Message);
        }
    };

    return (
        <div>
            <label htmlFor="buffer-index" style={{ color: '#666' }}>Buffer Index</label>
            <input
            id="buffer-index"
            type="number"
            aria-label='Buffer Index'
            value={value}
            onChange={handleChange}
            min="0"
            style={{
                width: '100%',
                padding: '10px',
                fontFamily: 'monospace'
            }}
            />
        </div>
    );
};

export default WorkerModifier;