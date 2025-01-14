import { Immerable } from '@/utils/models/Immerable';

export class Transaction extends Immerable {
  id: string;

  constructor() {
    super();

    this.id = '';
  }
}
