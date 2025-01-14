import { Immerable } from '@/utils/models/Immerable';

export class Wallet extends Immerable {
  id: string;

  constructor() {
    super();

    this.id = '';
  }
}
