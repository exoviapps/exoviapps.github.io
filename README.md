# Exovia – web sitesi

Sade, sunucusuz bir site. Çerez ve takip yok, tüm fontlar ve görseller sitenin içinde.

```
index.html            ana sayfa: iki kutu (Uygulamalar / Oyunlar) + yayındaki uygulamalar
apps/index.html       uygulama listesi (üstte yayında, altta yakında)
zeitkonto/index.html  Mein Zeitkonto tanıtım sayfası (yakında)
iptv-player/index.html Exovia IPTV Player sayfası (yakında; sadece canlı altyazı anlatılır, içerik/kanal reklamı yok)
games/index.html      oyun listesi
okey/index.html       Exovia Okey tanıtım sayfası (okey/join.html = masa daveti, dokunma)
cayevi/index.html     Çay Evi tanıtım sayfası (2. dükkânın ne olduğunu asla yazma)
assets/hub.css        ana sayfa, listeler ve oyun sayfalarının stili
myfinance/index.html  MyFinance tanıtım sayfası
energieverbrauch/     Mein Energieverbrauch tanıtım sayfası (yakında / coming soon)
augenpause/           Göz Molası / Augenpause tanıtım sayfası (yakında); görseller assets/img/gm_*.svg
assets/img/gozmolasi-icon.svg  Göz Molası / Augenpause ikonu (ana sayfada "yakında" kartı)
datenschutz.html      gizlilik politikası (site + her uygulama için bir bölüm)
impressum.html        künye
assets/               stil, dil kodu, fontlar, görseller
```

## Yayınlamadan önce doldur
`impressum.html` ve `datenschutz.html` içindeki sarı işaretli alanlar:
- `[Straße und Hausnummer]`, `[PLZ Ort]` (iki dosyada da)
- `[USt-IdNr. …]`: numaran yoksa impressum.html'deki o bölümü sil

## GitHub Pages'te yayınlama
1. GitHub → **New repository** → ad: **`exovia.github.io`** → **Public** → Create.
   (Finanzapp reposu private kalır, ona dokunma.)
2. **Add file → Upload files** → bu klasörün **içindekileri** sürükle bırak (`index.html`, `myfinance`, `assets`, `datenschutz.html`, `impressum.html`) → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. 1–2 dakika sonra site açılır: **https://exovia.github.io/**

## Play Console'a ekle
- App-Inhalte → Datenschutzerklärung: `https://exovia.github.io/datenschutz.html#myfinance`
- Store-Eintrag → Website: `https://exovia.github.io/myfinance/`

## Yeni uygulama eklemek
1. `myfinance` klasörünü kopyala (örnek: `yeniapp`), metinleri ve görselleri değiştir.
2. `apps/index.html` (oyunsa `games/index.html`) içinde bir `class="item"` satırını kopyala, metinleri `window.I18N` içinde TR/DE/EN ekle. Yayına girince `index.html` listesine de koy.
3. `datenschutz.html` dosyasına yeni uygulama için bir bölüm ekle (`id="yeniapp"`).

Dil: Sayfa tarayıcının diline göre açılır (TR / DE / diğerleri EN). Metinler her sayfanın altındaki `window.I18N` içinde.

## Ziyaretçi sayacı
GoatCounter (çerezsiz). Her sayfanın sonunda `assets/count.js` satırı var; `okey/join.html` bilerek hariç (masa kodları sayılmasın). Play Store düğmelerinde `data-goatcounter-click` var. Yeni sayfaya aynı satırı ekle.
