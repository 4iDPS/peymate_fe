export interface ProcessEnv {
  [key: string]: string | undefined;
}

declare global {
  var process: {
    env: ProcessEnv;
  };
}

export type ResponseResult<T> =
  | {
      data: T;
    }
  | {
      err: string;
    };

// This is needed to make the file a module
export {};
