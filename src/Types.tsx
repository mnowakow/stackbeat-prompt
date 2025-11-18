export interface Message {
  type: string;
  value: unknown;
}

export const WorkerType = {
  UpdateCode: "updateCode",
  UpdateProcessInt: "updateProcessInt"
} as const;

export type WorkerType = typeof WorkerType[keyof typeof WorkerType];
