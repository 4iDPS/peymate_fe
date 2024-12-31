export interface ProcessEnv {
  [key: string]: string | undefined;
}

declare global {
  var process: {
    env: ProcessEnv;
  };
}

// This is needed to make the file a module
export {};
