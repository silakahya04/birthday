# Doğum Günü Sürpriz Sitesi 💗

## Nasıl çalıştırılır?
1. ZIP'i çıkar.
2. `index.html` dosyasına çift tıkla.
3. Site açılır.

## Şifre nasıl değiştirilir?
`script.js` dosyasında şu satırı bul:

const correctPassword = "1234";

1234 yerine istediğin özel şifreyi yaz.

## Fotoğraf nasıl eklenir?
En kolay yol:
1. Fotoğrafları klasöre koy: `foto1.jpg`, `foto2.jpg` gibi.
2. `index.html` içinde Foto 1 yazan divleri şu hale getir:

<img src="foto1.jpg" alt="Bizim fotoğrafımız">

Sonra CSS'te `.photo img` için stil ekleyebilirsin.

## Müzik nasıl eklenir?
Klasöre `music.mp3` isimli bir dosya koy.
Butona basınca çalar.
