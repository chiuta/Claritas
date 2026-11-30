# Claritas — Pravila privatnosti

**Verzija 1.10.2 · Zadnje ažuriranje: 18. 11. 2026.** · Hrvatski · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Izvorni tekst. Prijevodi su strojno potpomognuti i još ih nisu pregledali izvorni govornici; ako se formulacije razlikuju, prevladava ovaj engleski tekst.

Claritas je besplatno proširenje otvorenog koda (MIT) za pristupačnost. **Nema telemetriju, analitiku, račune ni vlastite poslužitelje.** Ovaj dokument točno navodi što pohranjuje i nekoliko slučajeva u kojima vaš preglednik (a ne Claritas) komunicira s trećom stranom.

## Što Claritas pohranjuje
Sve se čuva u pohrani proširenja vašeg preglednika (`storage.local`):
- vaše postavke, profili i pravila po web‑mjestu;
- neobvezne značajke koje uključite: popis za čitanje i bilješke, vaš CSS po web‑mjestu, rječnik koji uvezete, istaknuti dijelovi.

Snimke zaslona i snimanja zaslona stvaraju se u pregledniku i spremaju izravno u vašu mapu Preuzimanja. Claritas ih nikad ne prenosi.

Sve to možete izvesti ili izbrisati iz skočnog prozora, ili uklanjanjem proširenja.

## Što Claritas čita
Da bi radio svoj posao (ispravljao kontrast, čitao naglas, provodio reviziju itd.), skripta sadržaja čita stranice koje posjećujete **unutar vašeg preglednika**. Claritas sadržaj stranice nikamo ne šalje. Gumb „What leaves the browser?” u ploči neobveznih modula čita vlastiti kôd proširenja i navodi svaki mrežni poziv koji pronađe, pa to možete sami provjeriti.

Za procjenu kontrasta teksta postavljenog preko pozadinske slike, skripta sadržaja može lokalno dekodirati tu sliku (mali canvas) kad je to slika `data:`/`blob:` ili dolazi s istog web‑mjesta kao i stranica (obično već u kešu preglednika). Claritas nikad ne dohvaća slike s drugih web‑mjesta, a ništa o slici se ne pohranjuje niti šalje.

## Slučajevi u kojima podaci mogu napustiti vaš preglednik
Ovi nikad nisu uključeni zadano, nego samo na vaš izričit zahtjev:
1. **Gumb definicije**: otvara dexonline.ro ili Wiktionary u novoj kartici, samo kad ga pritisnete. Ta web‑mjesta tada vide riječ koju ste tražili.
2. **Glasovno upravljanje i titlovi uživo (Chrome)**: zvuk obrađuje usluga prepoznavanja govora preglednika, prema Googleovim uvjetima. Firefox nema takvu uslugu.
3. **Sinkronizacija postavki (zadano isključeno)**: koristi vlastiti `storage.sync` vašeg preglednika, koji sinkronizira proizvođač preglednika. Uključene su samo postavke i pravila po web‑mjestu, nikad rječnik, bilješke, snimke zaslona ni snimke.
4. **AI na uređaju (zadano isključeno)**: koristi Prompt API preglednika Chrome s modelom koji je već na vašem računalu. Claritas ne šalje tekst stranice nijednom poslužitelju; Chrome može preuzeti vlastiti model, što je ponašanje Chromea.
5. **Neobvezni paketi** (`-ocr`, `-axe`, `-pdf`) uključeni su u paket i rade lokalno; ne šalju zahtjeve.

## Dopuštenja
- `storage`: spremanje vaših postavki.
- Pristup svim web‑mjestima (skripta sadržaja na `<all_urls>`, svi okviri): potreban za primjenu ispravaka kontrasta, tema i alata na bilo kojoj stranici na kojoj ih odlučite koristiti. Proširenje se može onemogućiti globalno ili po web‑mjestu.

## Djeca
Claritas ne prikuplja osobne podatke ni od koga, uključujući djecu.

## Promjene
Promjene ovih pravila pojavljuju se u ovoj datoteci i u povijesti repozitorija: https://github.com/chiuta/Claritas

## Kontakt
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
