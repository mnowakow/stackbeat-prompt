import "./App.css";
import { CodeInput } from "./CodeInput";
import { useCodeStore } from "./store/CodeStore";
import { useEffect, useRef, useState } from "react";
import StackbeatSynth from "./stackbeat/synth";
import WorkerModifier from "./WorkerModifier";

function App() {
  const code = useCodeStore((state) => state.code);
  const synthRef = useRef<StackbeatSynth | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isAudioReady, setIsAudioReady] = useState(false);

  // Initialize audio on first user interaction
  const initAudio = async () => {
    if (audioContextRef.current) return;

    audioContextRef.current = new AudioContext();
    synthRef.current = new StackbeatSynth(audioContextRef.current);
    await synthRef.current.init();
    setIsAudioReady(true);
    console.log("Audio initialized");
  };

  const stopAudio = () => {
    if (synthRef.current) {
      synthRef.current.disconnect();
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
      synthRef.current = null;
      setIsAudioReady(false);
      console.log("Audio stopped");
    }
  };

  // Update synth when code changes
  useEffect(() => {
    if (code && isAudioReady && synthRef.current) {
      synthRef.current.updateCode(code);
    }
  }, [code, isAudioReady]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.disconnect();
      }
    };
  }, []);

  return (
    <>
      <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h1>StackBeat Audio Generator</h1>
        <p style={{ color: "#666", marginBottom: "20px" }}>
          Alllowed Symbols: <code>+ - * / % ^ & | &lt; &gt; ~ ! # $ _ @ 0-9</code>
        </p>

        {!isAudioReady ? (
          <button
            onClick={initAudio}
            style={{
              padding: "10px 20px",
              marginBottom: "20px",
              fontSize: "16px",
              cursor: "pointer",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Start Audio
          </button>
        ) : (
          <button
            onClick={stopAudio}
            style={{
              padding: "10px 20px",
              marginBottom: "20px",
              fontSize: "16px",
              cursor: "pointer",
              background: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Stop Audio
          </button>
        )}
        {/* <div style={{ display: 'flex', gap:"5%"}}> */}

        <WorkerModifier />
        <CodeInput />
        {/* </div> */}
      </div>
    </>
  );
}

export default App;
