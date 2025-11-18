import React from 'react';
import { useCodeStore } from "./store/CodeStore";

export const CodeInput: React.FC = () => {
    const setCode = useCodeStore((state) => state.setCode);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const allowedChars = /^[+\-*/0-9><$_#~!%&|^@]*$/;
        const value = e.target.value;
        
        if (!allowedChars.test(value)) {
            e.target.value = e.target.value.slice(0, -1);
            return;
        }
        
        if (allowedChars.test(value)) {
            setCode(value);
        }
    };

    return (
        <div>
            <label htmlFor="code-input" style={{ color: '#666' }}>Code Input</label>
            <textarea
                onChange={handleChange}
                placeholder="Insert Code..."
                style={{
                    width: '100%',
                    minHeight: '200px',
                    padding: '10px',
                    fontFamily: 'monospace'
                }}
            />
        </div>
    );
};