export type ResponseResult<T> =
  | {
      data: T;
    }
  | {
      err: string;
    };

export {};
