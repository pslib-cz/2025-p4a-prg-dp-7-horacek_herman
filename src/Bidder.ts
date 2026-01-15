import { Observer } from './Observer';

export class Bidder implements Observer {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  update(price: number): void {
    console.log(`${this._name}: Nová cena je ${price} Kč`);
  }
}
