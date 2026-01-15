import { AuctionItem } from './AuctionItem';
import { Bidder } from './Bidder';

console.log('=== Inicializace aukčního systému ===');
const item = new AuctionItem('Starožitná váza', 1000);
console.log(`Předmět: ${item.name}`);
console.log(`Výchozí cena: ${item.price} Kč`);

console.log('\n=== Registrace zájemců ===');
const bidder1 = new Bidder('Jan Novák');
const bidder2 = new Bidder('Marie Svobodová');
const bidder3 = new Bidder('Petr Dvořák');
const bidder4 = new Bidder('Eva Procházková');
const bidder5 = new Bidder('Tomáš Černý');

item.attach(bidder1);
console.log(`${bidder1.name} se připojil k aukci`);
item.attach(bidder2);
console.log(`${bidder2.name} se připojila k aukci`);
item.attach(bidder3);
console.log(`${bidder3.name} se připojil k aukci`);
item.attach(bidder4);
console.log(`${bidder4.name} se připojila k aukci`);
item.attach(bidder5);
console.log(`${bidder5.name} se připojil k aukci`);

console.log('\n=== Zahájení aukce ===');
console.log('První příhoz:');
item.setPrice(1500);

console.log('\nDruhý příhoz:');
item.setPrice(2000);

console.log('\n=== Odhlášení některých účastníků ===');
item.detach(bidder1);
console.log(`${bidder1.name} opustil aukci`);
item.detach(bidder3);
console.log(`${bidder3.name} opustil aukci`);

console.log('\nTřetí příhoz:');
item.setPrice(2500);

console.log('\nČtvrtý příhoz:');
item.setPrice(3000);

console.log('\n=== Další účastník opouští aukci ===');
item.detach(bidder5);
console.log(`${bidder5.name} opustil aukci`);

console.log('\nPátý příhoz:');
item.setPrice(3500);

console.log('\nŠestý příhoz:');
item.setPrice(4000);

console.log('\n=== Ukončení aukce ===');
console.log(`Konečná cena: ${item.price} Kč`);
console.log(`Zbývající účastníci: ${bidder2.name}, ${bidder4.name}`);

