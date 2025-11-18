import { useWorkerStore } from "../store/WorkerStore";
import { WorkerType, type Message } from "../Types";

class StackbeatSynth {
  audio: AudioContext;
  code: string;
  g: (s: number, R: number) => number;
  lastCode: string;
  stackbeatWorker: AudioWorkletNode | null = null;
  streamDestination: MediaStreamAudioDestinationNode | null = null;
  isInitialized: boolean = false;
  setWorker = useWorkerStore.getState().setWorker;

  constructor(audio: AudioContext) {
    this.audio = audio;
    this.code = this.parse("");
    this.g = Function("s,R", "s=[R=s];" + this.code + "return s.pop()") as (s: number, R: number) => number;
    this.lastCode = this.code;
  }

  async init(): Promise<void> {
    if (this.isInitialized) return;

    try {
      await this.audio.audioWorklet.addModule("./stackbeat-worker.js");

      this.stackbeatWorker = new AudioWorkletNode(this.audio, "stackbeat-worker");
      this.setWorker(this.stackbeatWorker);
      this.streamDestination = this.audio.createMediaStreamDestination();    
      this.stackbeatWorker.connect(this.audio.destination);
      this.isInitialized = true;
      
      console.log("StackBeat initialized");
    } catch (error) {
      console.error("Failed to initialize StackBeat:", error);
    }
  }

  updateCode(code: string): void {
    if (!this.isInitialized || !this.stackbeatWorker) {
      console.warn("StackBeat not initialized yet");
      return;
    }

    const parsedCode = this.parse(code);
    this.code = parsedCode;
    this.stackbeatWorker.port.postMessage({ type: WorkerType.UpdateCode, value: parsedCode } as Message);
  }

  // Based on StackBeat JavaScript implementation found at esolangs: https://esolangs.org/wiki/StackBeat
  parse(code: string): string {
    const w: string[] = code.split("");
    let r: string = "";
    let v: string = "";
    let e: string | undefined;
    while ((e = w.shift())) {
      if (!isNaN(+e)) {
        v += e;
      } else {
        if (v) {
          r += "Y(" + +v + ");";
          v = "";
        }
        r +=
          (e == "@"
            ? "s=s.concat(s.slice(-1))"
            : e == "_"
            ? "Y(R)"
            : e == "$"
            ? "Z"
            : e == "#"
            ? "Y(Z,Z)"
            : ~"+-*/%^&|".indexOf(e)
            ? "Y(Z" + e + "Z)"
            : ~"<>".indexOf(e)
            ? "Y(Z" + e + e + "Z)"
            : ~"~!".indexOf(e)
            ? "Y(+" + e + "Z)"
            : "") + ";";
      }
    }

    return r.replace(/Z/g, "s.pop()").replace(/Y/g, "s.push");
  }

  disconnect(): void {
    if (this.stackbeatWorker) {
      this.stackbeatWorker.disconnect();
    }
    if (this.audio.state !== 'closed') {
      this.audio.close();
    }
  }
}

export default StackbeatSynth;