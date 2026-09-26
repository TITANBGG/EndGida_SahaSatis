# EndGıdaSaha

Gaziantep saha satış noktaları, ürün kataloğu ve ziyaret planı. Mevcut arayüz `public/app.html` altında korunur; `/` bu sayfaya yönlendirir. `public/extra-locations.js` başlangıç noktalarını içerir.

Mağaza, ürün, müşteri, teklif/sipariş ve koordinat kayıtları Cloudflare D1 üzerinde `/api/records` ile tutulur. Site erişim politikası kimlerin ortak veriyi görebileceğini belirler. API, platformun ilettiği oturum kimliğini gerektirir. Önceden yalnızca tarayıcıda kaydedilen mağaza ve ürünler ilk başarılı bağlantıda hesaba taşınır.

## Geliştirme

```sh
npm ci
npm run db:generate
npm run build
```

Yeni D1 şeması üretildikten sonra `drizzle/` dosyaları kaynakla birlikte yayınlanır. Yerel önizlemede önce migration dosyasını yerel D1'e uygulamak gerekir.

Gerçek yol süresine göre rota optimizasyonu yapılmaz. Koordinatı olan noktaların kuş uçuşu mesafesi kullanılır; navigasyon Google Haritalar bağlantısıyla açılır.
