# rn-flexbox-ornekleri

Web Flexbox ile React Native Flexbox arasındaki farkları gösteren küçük bir Expo projesi.

```bash
npm install
npx expo start --ios
```

Alttaki düğmelerle örnekler arasında geçilir. Her örnek `ornekler/` içinde ayrı bir dosyadır.

| Dosya | Konu |
| --- | --- |
| `Yon.tsx` | Varsayılan `flexDirection: column` |
| `Ortala.tsx` | Ortalama ve `flex: 1` |
| `Menu.tsx` | Menü çubuğu |
| `Esit.tsx` | `flex: 1` ile eşit paylaşım |
| `Sigmayan.tsx` | `flexShrink` varsayılanı ve taşan metin |
| `Etiketler.tsx` | `flexWrap` ve `gap` |
| `Satirlar.tsx` | `alignContent` |
| `Kartlar.tsx` | Grid olmadan kart dizisi |

React Native 0.88 ve Expo SDK 58 ile iOS Simulator'da denendi. Android'de denenmedi.
