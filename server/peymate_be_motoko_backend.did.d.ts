import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export interface User {
  principal: string;
  name: [] | [string];
  createdAt: bigint;
  isActive: [] | [boolean];
  email: [] | [string];
  updatedAt: bigint;
  privateKey: [] | [string];
  telegramId: string;
}
export interface _SERVICE {
  checkLogin: ActorMethod<[string, string], boolean>;
  createUser: ActorMethod<[string, string, [] | [string], [] | [string], [] | [string]], boolean>;
  deleteUser: ActorMethod<[string, string], boolean>;
  encrypted_symmetric_key: ActorMethod<[string, Uint8Array | number[]], string>;
  getUser: ActorMethod<[string, string], [] | [User]>;
  isUserExist: ActorMethod<[string], boolean>;
  listUsers: ActorMethod<[], Array<[string, User]>>;
  symmetric_key_public_key: ActorMethod<[], string>;
  updateUser: ActorMethod<
    [string, [] | [string], [] | [string], [] | [boolean], [] | [string]],
    boolean
  >;
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
