# Claritas — Privateca politiko

**Versio 1.10.2 · Lasta ĝisdatigo: 18 Nov 2026** · Esperanto · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Fonta teksto. La tradukoj estas maŝine helpataj kaj ankoraŭ ne reviziitaj de denaskaj parolantoj; se la formulo malsamas, ĉi tiu angla teksto superas.

Claritas estas libera, malfermitkoda (MIT) alirebla etendaĵo. Ĝi havas **neniun telemetrion, neniun analizon, neniujn kontojn kaj neniujn proprajn servilojn**. Ĉi tiu dokumento diras precize, kion ĝi konservas, kaj la malmultajn kazojn, en kiuj via retumilo (ne Claritas) kontaktas trian partion.

## Kion Claritas konservas
Ĉio estas konservata en la etenda stokado de via retumilo (`storage.local`):
- viaj agordoj, profiloj kaj regulo laŭ retejo;
- laŭvolaj funkcioj, kiujn vi ŝaltas: legolisto kaj notoj, via CSS laŭ retejo, vortara dosiero, kiun vi importas, markadoj.

Ekrankopioj kaj ekranregistraĵoj estas kreataj en la retumilo kaj konservataj rekte en via dosierujo Elŝutoj. Claritas neniam alŝutas ilin.

Vi povas eksporti aŭ forigi ĉion ĉi el la ŝprucfenestro, aŭ forigante la etendaĵon.

## Kion Claritas legas
Por fari sian laboron (ripari kontraston, laŭtlegi, revizii ktp.) la enhava skripto legas la paĝojn, kiujn vi vizitas, **ene de via retumilo**. La enhavo de la paĝo ne estas sendata ien per Claritas. La butono "What leaves the browser?" en la panelo de laŭvolaj moduloj legas la propran kodon de la etendaĵo kaj listigas ĉiun reton‑vokon, kiun ĝi trovas, por ke vi mem povu kontroli tion.

Por taksi la kontraston de teksto metita super fonbildo, la enhava skripto povas loke malkodi tiun bildon (malgranda kanvaso), kiam ĝi estas bildo `data:`/`blob:` aŭ venas de la sama retejo kiel la paĝo (kutime jam en la kaŝmemoro de la retumilo). Bildoj de aliaj retejoj neniam estas akiritaj de Claritas, kaj nenio pri la bildo estas konservata aŭ sendata.

## Kazoj, en kiuj datumoj povas eliri el via retumilo
Ĉi tiuj neniam estas ŝaltitaj defaŭlte aŭ nur per via eksplicita ago:
1. **Butono de difino**: malfermas dexonline.ro aŭ Wiktionary en nova langeto, nur kiam vi premas ĝin. Tiuj retejoj tiam vidas la vorton, kiun vi serĉis.
2. **Voĉa regado kaj vivaj subtitoloj (Chrome)**: la voĉrekona servo de la retumilo prilaboras la sonon, laŭ la kondiĉoj de Google. Firefox ne havas tian servon.
3. **Sinkronigo de agordoj (defaŭlte malŝaltita)**: uzas la propran `storage.sync` de via retumilo, kiun la vendisto de la retumilo sinkronigas. Inkluzivitaj estas nur agordoj kaj reguloj laŭ retejo, neniam la vortaro, notoj, ekrankopioj aŭ registraĵoj.
4. **AI sur la aparato (defaŭlte malŝaltita)**: uzas la Prompt API de Chrome kun la modelo jam ĉe via komputilo. Claritas ne sendas paĝan tekston al ajna servilo; Chrome povas elŝuti sian propran modelon, kio estas konduto de Chrome.
5. **Laŭvolaj pakaĵoj** (`-ocr`, `-axe`, `-pdf`) estas enpakitaj kaj funkcias loke; ili faras neniujn petojn.

## Permesoj
- `storage`: konservi viajn agordojn.
- Aliro al ĉiuj retejoj (enhava skripto sur `<all_urls>`, ĉiuj kadroj): necesa por apliki kontrastajn riparojn, etosojn kaj ilojn sur ajna paĝo, kie vi elektas uzi ilin. La etendaĵo povas esti malŝaltita tutmonde aŭ laŭ retejo.

## Infanoj
Claritas kolektas neniujn personajn datumojn de iu ajn, inkluzive de infanoj.

## Ŝanĝoj
Ŝanĝoj al ĉi tiu politiko aperas en ĉi tiu dosiero kaj en la historio de la deponejo: https://github.com/chiuta/Claritas

## Kontakto
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
