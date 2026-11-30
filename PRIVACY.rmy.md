# Claritas — Politika vaś e privatnost

**Version 1.10.2 · Paluni aktualizacija: 18 Nov 2026** · Anglikano · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Izvorno text. E prevodurja si kerde le mašinasa thaj na si ankhi dikhle katar manuša so vakeren e čhiba; te si diferenca ando alava, kava anglikano text si o baro.

Claritas si jekh bi-love, open-source (MIT) accessibility extension. Si les **bi telemetrija, bi analitika, bi akaunturja thaj bi korkoro serverurja**. Kava dokumento phenel čačes so ikerel thaj e ṭhikne situacije kana ćiro browser (na Claritas) vakerel jekhe trito rigasa.

## So ikerel Claritas
Sa ikerel pes ando extension storage le browseroskoro (`storage.local`):
- ćire setingurja, profilurja thaj e rules pe sako site;
- opcionalne funkcije so ušťares: reading list thaj notiči, ćiro CSS pe sako site, jekh dictionary file so importines, highlights.

E screenshoturja thaj e screen recordings kerel pes ando browser thaj mukhel pes ke ćiro Downloads folder. Claritas ni kana na uploadinel len.

Šaj te eksportines vaj te našares sa kava katar o popup, vaj te anes avri o extension.

## So citil Claritas
Te kerel pesko buti (te sasterel o kontrast, te citinel baro, audit, etc.) o content script citil e pagine so dikhes **ando ćiro browser**. O content le paginako na bičhalel pes khaj ko Claritas. O buton „What leaves the browser?” ando panelo le opcionale modulenqo citil o kod le extensionosko korkoro thaj sikavel sa e network vičinipa so arakhel, aj te šaj te kontrolines korkoro.

Te dikhel o kontrast le textosko thodo pe jekh background image, o content script šaj te dekodil kodi image lokalo (jekh ṭhikno canvas) kana si `data:`/`blob:` image vaj kana avel katar o ista site sar i pagina (normalno si dija ando browser cache). E images katar avere sitejurja ni kana na lel pes katar Claritas, thaj khanči vaś e image na ikerel pes vaj bičhalel pes.

## Situacije kana e data šaj te nikhlen katar ćiro browser
Kala si ni kana ušťarde default vaj samo pe ćiri expresno akcija:
1. **Definition buton**: ušťarel o dexonline.ro vaj o Wiktionary ando nevo tab, samo kana thas les. Kala sitejurja dikhen o alav so rodlan.
2. **Voice control thaj live captions (Chrome)**: o speech-recognition servisi le browseroskoro procesil o audio, tela e kondicije le Google-oskere. Firefox nane les kodi servisi.
3. **Settings sync (default phandlo)**: isteminel o `storage.sync` le browseroskoro, so sinkronil lo browser vendor. Si ande samo e setingurja thaj e rules pe site, ni kana o dictionary, e notiči, e screenshoturja vaj e recordings.
4. **On-device AI (default phandlo)**: isteminel o Prompt API le Chrome-oskoro le modelosa so si dija pe ćiro kompjuteri. Claritas na bičhalel page text ko khanči server; Chrome šaj te downloadinel pesko korkoro model, so si o Chrome-oskoro kerdipe.
5. **Opcionalne pachete** (`-ocr`, `-axe`, `-pdf`) si bundluime thaj kerel buti lokalo; na kerel requestenqe.

## Permisiji
- `storage`: ikerel ćire setingurja.
- Access ko sa e sitejurja (content script ko `<all_urls>`, sa e frame-urja): trebul te del e kontrast sastaripa, tema thaj instrumentura pe sa pagina so alaves te isteminen len. O extension šaj te phandel pes globalo vaj pe site.

## Čhave
Claritas na ćidel personalne data katar khanči, vi katar čhave.

## Paruvimata
E paruvimata ki kaja politika aven ando kava file thaj ando istorija le repositoryosko: https://github.com/chiuta/Claritas

## Kontakto
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
