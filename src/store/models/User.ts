import { Immerable } from '@/utils/models/Immerable';

export class User extends Immerable {
  name: string;
  email: string;
  ii: string;
  token: string;

  constructor() {
    super();

    this.name = '';
    this.email = '';
    this.ii = '';
    this.token = '';
  }
}
