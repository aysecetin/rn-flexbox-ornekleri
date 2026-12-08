# React Native Flexbox Örnekleri

**Web'de bildiğiniz Flexbox, React Native'de neden farklı görünüyor?** Bu küçük Expo uygulaması farkları sekiz ekranda gösteriyor. Her ekranda iki hal alt alta duruyor: biri varsayılan ya da eksik stil, diğeri değiştirilmiş hali.

*In English: a small Expo app, in Turkish, showing how Flexbox in React Native differs from the web.*

## Kısaca farklar

| Konu | Web | React Native |
| --- | --- | --- |
| `flexDirection` varsayılanı | `row` | `column` |
| `flexShrink` varsayılanı | `1` | `0` |
| `alignContent` varsayılanı | satırlar gerilir | `flex-start` |
| `flex` | kısaltma (`1 1 200px`) | tek bir sayı |
| Sayılar | birimli (`12px`) | birimsiz (`12`) |
| `display` | `flex`, `grid`, `block` ve diğerleri | `flex`, `none`, `contents` |
| Özellik adları | `background-color` | `backgroundColor` |

## Çalıştırma

Gerekenler: Node.js, ve iOS Simulator için Xcode kurulu bir Mac.

```bash
git clone https://github.com/aysecetin/rn-flexbox-ornekleri
cd rn-flexbox-ornekleri
npm install
npx expo start --ios
```

Uygulama açılınca ekranın altındaki düğmelerle örnekler arasında geçin. Bir dosyayı değiştirip kaydettiğinizde ekran kendiliğinden yenilenir.

React Native 0.88 ve Expo SDK 58 ile iOS Simulator'da denendi. Android'de denenmedi.

## Örnekler

Görsellerdeki React Native kareleri iOS Simulator'dan, web kareleri Chrome'dan alındı. Web karşılıkları bu repoda yok, yalnızca karşılaştırma için.

### 1. Yön

[`ornekler/Yon.tsx`](ornekler/Yon.tsx), uygulamada **Yön**

`flexDirection` yazmazsanız öğeler alt alta dizilir ve enine uzar. Yan yana istiyorsanız `flexDirection: 'row'` gerekir.

<img src="docs/rn-1-yon.png" width="700" alt="Aynı stil: web'de kutular yan yana, React Native'de alt alta">

**Deneyin:** `varsayilan` stiline `flexDirection: 'row-reverse'` ekleyin.

### Yazım farkı

React Native'de CSS dosyası yok; stiller `StyleSheet.create` ile JavaScript nesnesi olarak yazılır.

<img src="docs/rn-2-yazim.png" width="700" alt="Solda CSS, sağda aynı kartın StyleSheet yazımı">

### 2. Ortalama

[`ornekler/Ortala.tsx`](ornekler/Ortala.tsx), uygulamada **Ortala**

`justifyContent` ve `alignItems` tek başına yetmeyebilir. Kapsayıcı yalnızca içeriği kadar yüksekse dikeyde ortalanacak boşluk yoktur. `flex: 1` kapsayıcıya boş alanı verir.

<img src="docs/rn-3-ortala.png" width="700" alt="flex: 1 olmadan kutu üstte, flex: 1 ile ortada">

**Deneyin:** `yuksekliksiz` stiline `height: 100` ekleyin.

### 3. Menü çubuğu

[`ornekler/Menu.tsx`](ornekler/Menu.tsx), uygulamada **Menü**

Web'deki menü CSS'ini camelCase'e çevirmek yetmez: `flexDirection: 'row'` eklenmezse logo ve bağlantılar alt alta kalır.

<img src="docs/rn-4-menu.png" width="700" alt="Menü: row eklenene kadar alt alta">

**Deneyin:** `menu` stilinde `space-between` yerine `space-evenly` yazın.

### 4. flex: 1

[`ornekler/Esit.tsx`](ornekler/Esit.tsx), uygulamada **flex: 1**

Pozitif bir `flex` değeri `flexGrow`, `flexShrink: 1` ve `flexBasis: 0` demektir. Üç öğeye de `flex: 1` verince genişlikler eşitlenir.

<img src="docs/rn-5-flex1.png" width="700" alt="flex olmadan içerik kadar, flex 1 ile eşit genişlik">

**Deneyin:** alttaki sahnede "Bildirimler" kutusunun `style` değerini `{ flex: 2 }` yapın.

### 5. Sığmayan metin

[`ornekler/Sigmayan.tsx`](ornekler/Sigmayan.tsx), uygulamada **Sığmayan**

`flexShrink` varsayılanı `0` olduğu için satırdaki uzun metin dışarı taşar. Metne `flexShrink: 1` verince sığar.

<img src="docs/rn-6-sigmayan.png" width="700" alt="flexShrink verilene kadar metin dışarı taşıyor">

**Deneyin:** `kuculebilir` stilindeki değeri `0` yapın, taşma geri gelir.

### 6. Etiketler

[`ornekler/Etiketler.tsx`](ornekler/Etiketler.tsx), uygulamada **Etiketler**

`flexWrap: 'wrap'` sığmayan etiketleri alt satıra indirir. `gap` React Native'de de çalışır.

<img src="docs/rn-7-etiketler.png" width="700" alt="wrap olmadan taşma, wrap ile alt satıra geçiş">

**Deneyin:** `sarmali` stilinde `gap` yerine `rowGap: 20` ve `columnGap: 4` yazın.

### 7. Satırların dağılımı

[`ornekler/Satirlar.tsx`](ornekler/Satirlar.tsx), uygulamada **Satırlar**

Birden fazla satır olduğunda React Native onları üstte toplar. Web'deki gibi gerilmeleri için `alignContent: 'stretch'` yazın.

<img src="docs/rn-8-satirlar.png" width="700" alt="Web satırları geriyor, React Native üstte topluyor">

**Deneyin:** `ger` stilindeki değeri `'space-between'` yapın.

### 8. Kart dizisi

[`ornekler/Kartlar.tsx`](ornekler/Kartlar.tsx), uygulamada **Kartlar**

Grid yok. `flexGrow: 1` ile kurulan dizide son satırda tek kalan kart bütün satıra yayılır. İkinci hal, `onLayout` ile kapsayıcının genişliğini alıp kart genişliğini hesaplar; sütunlar hizalı kalır.

<img src="docs/rn-9-kartlar.png" width="700" alt="flexGrow ile son kart yayılıyor, hesaplı genişlikle hizalı">

**Deneyin:** `EN_AZ` değerini `100` yapın, üç sütun açılır.

## Dosya yapısı

| Yol | İçinde ne var |
| --- | --- |
| `App.tsx` | Alttaki düğmeler ve seçili örneği gösteren ekran |
| `ornekler/` | Her örnek için bir dosya |
| `ornekler/ortak.tsx` | Renkler ve örneklerin kullandığı `Sahne` ile `Kutu` bileşenleri |
| `docs/` | Bu sayfadaki görseller |

## Eksik olanlar

Güvenli alanlar (safe area), `ScrollView` ve `FlatList` ile uzun listeler ve ekran döndürme anlatılmıyor.

## İlgili

Bu proje [Medium'daki CSS yazı serimin](https://medium.com/@aysecetin) React Native bölümü için hazırlandı. Web tarafını tarayıcıda denemek için: [CSS Düzen Atölyesi](https://aysecetin.github.io/css-duzen-atolyesi/).
