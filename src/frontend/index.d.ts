export interface ProcessEnv {
  [key: string]: string | undefined;
}

declare global {
  // eslint-disable-next-line no-var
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
