import { Immerable } from '@/utils/models/Immerable';

export class Wallet extends Immerable {
  pk: string;

  constructor() {
    super();

    this.pk = '';
  }
}
