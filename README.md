# Umut Polat Apps – web sitesi

Sade, sunucusuz bir site. Çerez ve takip yok, tüm fontlar ve görseller sitenin içinde.

```
index.html            ana sayfa: tüm uygulamalar
myfinance/index.html  MyFinance tanıtım sayfası
datenschutz.html      gizlilik politikası (site + her uygulama için bir bölüm)
impressum.html        künye
assets/               stil, dil kodu, fontlar, görseller
```

## Yayınlamadan önce doldur
`impressum.html` ve `datenschutz.html` içindeki sarı işaretli alanlar:
- `[Straße und Hausnummer]`, `[PLZ Ort]` (iki dosyada da)
- `[USt-IdNr. …]`: numaran yoksa impressum.html'deki o bölümü sil

## GitHub Pages'te yayınlama
1. GitHub → **New repository** → ad: **`umutpolat79.github.io`** → **Public** → Create.
   (Finanzapp reposu private kalır, ona dokunma.)
2. **Add file → Upload files** → bu klasörün **içindekileri** sürükle bırak (`index.html`, `myfinance`, `assets`, `datenschutz.html`, `impressum.html`) → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. 1–2 dakika sonra site açılır: **https://umutpolat79.github.io/**

## Play Console'a ekle
- App-Inhalte → Datenschutzerklärung: `https://umutpolat79.github.io/datenschutz.html#myfinance`
- Store-Eintrag → Website: `https://umutpolat79.github.io/myfinance/`

## Yeni uygulama eklemek
1. `myfinance` klasörünü kopyala (örnek: `yeniapp`), metinleri ve görselleri değiştir.
2. `index.html` içinde `<!-- APP: MyFinance -->` kartını kopyala, yeni uygulamaya göre düzenle.
3. `datenschutz.html` dosyasına yeni uygulama için bir bölüm ekle (`id="yeniapp"`).

Dil: Sayfa tarayıcının diline göre açılır (TR / DE / diğerleri EN). Metinler her sayfanın altındaki `window.I18N` içinde.
