# Aukční systém - Observer Pattern

## Použitý návrhový vzor

**Observer (Pozorovatel)**

## Důvod výběru

Observer pattern byl zvolen, protože řeší přesně popsaný problém: potřebu notifikovat více objektů o změnách stavu jiného objektu bez vytváření pevných závislostí mezi nimi. V kontextu aukčního systému je ideální, protože:

- Dražený předmět nemusí znát konkrétní třídy zájemců
- Umožňuje dynamické přidávání a odebírání pozorovatelů za běhu
- Zajišťuje okamžité informování všech zainteresovaných subjektů o změně ceny
- Dodržuje principy SOLID, zejména Open/Closed Principle a Dependency Inversion Principle

## Popis řešení

Systém implementuje Observer pattern pomocí dvou základních rozhraní:

- `Observer` - definuje metodu `update()`, kterou volá subjekt při změně stavu
- `Subject` - definuje metody pro registraci (`attach()`), odregistraci (`detach()`) a notifikaci (`notify()`) pozorovatelů

Třída `AuctionItem` představuje dražený předmět a implementuje rozhraní `Subject`. Udržuje seznam registrovaných pozorovatelů a při změně ceny automaticky notifikuje všechny.

Třída `Bidder` reprezentuje zájemce o aukci a implementuje rozhraní `Observer`. Při obdržení notifikace vypíše novou cenu.

## Instalace a spuštění

```bash
npm install
npm run dev
```

## Očekávaný výstup

```
=== První změna ceny ===
Jan Novák: Nová cena je 1500 Kč
Marie Svobodová: Nová cena je 1500 Kč

=== Odhlášení Jana Nováka ===

=== Druhá změna ceny ===
Marie Svobodová: Nová cena je 2000 Kč
```
