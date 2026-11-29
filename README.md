# DEVLETLER 2026

Mobil uyumlu, çevrim içi devlet yönetimi simülasyonu için başlangıç sürümü.

## Yerelde çalıştırma
1. Node.js 18 veya üstünü kurun.
2. Bu klasörde `npm install` çalıştırın.
3. `npm start` çalıştırın.
4. Tarayıcıda `http://localhost:3000` adresini açın.

## Render ile yayınlama
Bu projeyi GitHub deposuna yükleyip Render'da **New > Blueprint** üzerinden `render.yaml` dosyasını kullanabilirsiniz. Render'ın verdiği URL'yi oyuncularla paylaşın.

## Mevcut sürüm
- Oda oluşturma ve kodla katılma
- Aynı odadaki oyuncuların gerçek zamanlı listesi
- Ülke ve rol seçimi
- 3 aylık tur ilerletme
- Basit bütçe, gelir ve gider modeli
- 5 yılda bir seçim takvimi
- Harita, ekonomi, hükümet, siyaset, diplomasi ve savaş sekmeleri
- Yapay zekâ bakanları için örnek hükümet ekranı

## Sınırlar
Bu ilk prototipte oyun odaları sunucu belleğinde tutulur; sunucu yeniden başlarsa odalar sıfırlanır. Kalıcı kayıt, güvenli kullanıcı hesabı, ayrıntılı seçim algoritması, ülke bazlı gerçek veri ve kapsamlı oyun kuralları sonraki geliştirme aşamalarıdır. Savaş sekmesi soyut oyun durumu ve diplomasi içindir; gerçek dünyada şiddet veya saldırı planlaması içermez.
