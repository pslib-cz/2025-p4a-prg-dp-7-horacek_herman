import { Subject } from './Subject';
import { Observer } from './Observer';

export class AuctionItem implements Subject {
  private observers: Observer[] = [];
  private _price: number;
  private _name: string;

  constructor(name: string, initialPrice: number) {
    this._name = name;
    this._price = initialPrice;
  }

  get price(): number {
    return this._price;
  }

  get name(): string {
    return this._name;
  }

  setPrice(price: number): void {
    this._price = price;
    this.notify();
  }

  attach(observer: Observer): void {
    const isExist = this.observers.includes(observer);
    if (!isExist) {
      this.observers.push(observer);
    }
  }

  detach(observer: Observer): void {
    const observerIndex = this.observers.indexOf(observer);
    if (observerIndex !== -1) {
      this.observers.splice(observerIndex, 1);
    }
  }

  notify(): void {
    for (const observer of this.observers) {
      observer.update(this._price);
    }
  }
}
