import fetch from 'isomorphic-fetch';
import { Actor, HttpAgent, Identity } from '@dfinity/agent';
import { idlFactory, canisterId } from './../server';

const host = process.env.DFX_NETWORK === 'local' ? 'http://127.0.0.1:4943' : 'https://icp-api.io';

// use this function to create an actor with a given identity
export default function createActor({ identity }: { identity: Identity }) {
  const agent = new HttpAgent({ fetch, host, identity });
  const actor = Actor.createActor(idlFactory, { agent, canisterId });

  return actor;
}
