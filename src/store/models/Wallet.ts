import { Immerable } from '@/utils/models/Immerable';

export class Wallet extends Immerable {
  address: string;

  constructor() {
    super();

    this.address = '';
  }
}
