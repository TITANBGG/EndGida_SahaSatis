// Public business directories and company branch pages, compiled 2026-09-26.
// Entries: [brand/business, branch, address, category, source URL]. Empty addresses
// are discovery leads; the interface opens a Google Maps search rather than a route.
const extraLocations = [
  // Local markets: first-party branch listings.
  ['Sistemli Market','AVM','İncilipınar Mah. Nail Bilen Cad. No:20, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Gazikent','Atakent Mah. 16. Cadde No:37, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Fıstıklık','Fıstıklık Mah. 152072 Nolu Sok. No:33/Tic.7, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Tugay','Güvenevler Mah. 29002 Nolu Sok. No:1, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Güvenevler','Atatürk Mah. 12. Cadde Yıldız Apt. No:10, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Emek','Emek Mah. Süheyla Tahaoğlu Sok. No:16/A, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Batıkent 2','Batıkent Mah. 09071 Nolu Cad. Sezer Sitesi C Blok, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Sistemli Market','Batıkent 1','Batıkent Mah. Kürşat Tüzmen Bulvarı Furkan Apt. Altı No:51/C, Şehitkamil','Yerel marketler','https://www.sistemlimarket.com.tr/subelerimiz/'],
  ['Güneşmar','Fıstıklık','Fıstıklık Mah. Turgut Özal Blv. No:250, Şehitkamil','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','Merveşehir','Merveşehir Mah. 49001 Nolu Cad. No:9, Şehitkamil','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','Basra','Onat Kutlar Mah. 55022 Nolu Cad. No:33, Şehitkamil','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','60. Yıl','60. Yıl Mah. Mehmet Oğuz Göğüş Cad. No:56/A, Şahinbey','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','Merinos','Merveşehir Mah. 49010 Nolu Cad. Blok No:2, Şehitkamil','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','8 Şubat','8 Şubat Mah. 82079 Nolu Cad. No:66, Şehitkamil','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','Karataş','Karataş Mah. 400. Cad. No:23/A, Şahinbey','Yerel marketler','https://gunesmar.com.tr/'],
  ['Güneşmar','Abdülhamit Han','Abdülhamit Han Mah. 191061 Nolu Sok. No:1/1, Şahinbey','Yerel marketler','https://gunesmar.com.tr/'],
  ['Hepmar','Güvenevler','Güvenevler Mah. 29023 Nolu Cad. No:7A, Şehitkamil','Yerel marketler','https://hepmar.com/sube/guvenevler-subesi'],
  ['Hepmar','Onkoloji','Onkoloji Bulvarı üzeri, Gaziantep','Yerel marketler','https://hepmar.com/sube/onkoloji-subesi'],
  ['Hepmar','Batıkent','Batıkent Mah. 74 Nolu Cad. Özmen Sitesi B Blok No:2, Şehitkamil','Yerel marketler','https://hepmar.com/sube/batikent-subesi'],
  ['Hepmar','Atatürk','Atatürk Mah. 80 Nolu Cad. Sema Sitesi A Blok No:1, Şehitkamil','Yerel marketler','https://hepmar.com/sube/ataturk-subesi'],
  ['Hepmar','Binevler','Binevler Mah. Üniversite Bulvarı 33 Nolu Sok. Şirinevler Sitesi No:226/A, Şahinbey','Yerel marketler','https://hepmar.com/sube/binevler-subesi'],
  ['Hepmar','Osmangazi','Osmangazi Mah. 56023 Nolu Sok. No:4/B, Şehitkamil','Yerel marketler','https://hepmar.com/subelerimiz'],

  // Restaurants and catering prospects: Gaziantep tourism authority lists names,
  // but no street addresses. Keep these as clearly marked discovery leads.
  ...['Akan Restaurant','Gaziantep Tenis ve Atıcılık Restaurant','Assado Kasapsteak House','Gatik Restaurant','Koyu Mavi Balık Restaurant','Hanneck Restaurant','Bayazhan Bistro','Memo Restaurant','Treff Restaurant','Kavaklık Senfoni Kafe Restaurant','Gaziantep Ney Restaurant','Gaziantep Gar Akınal Restaurant','Gaziantep Güven Et Mangal Restaurant','Lebowski','Bulla','Ayyuş Hanım Konağı','Happy Moon\'s','Sushico','Moda Kavaklık','Yemişhan bi\'tek meze','Prime Cadde BigChefs','Şeker Han','Kavaklık Kasr-ı','Akla Restaurant','Firik by Acıoğlu','Joe Prime Banetti Cadde','Sezen 1861','Big Chefs','Kajun Bring More'].map(name => [name,'','','HORECA · restoran','https://gaziantep.ktb.gov.tr/TR-375983/turizm-isletmesi-belgeli-lokantalar-ve-gastronomi-tesis-.html']),

  // Hotels with street addresses in the tourism authority's accommodation list.
  ['Doğan Bey Konağı','','Şahveli Mah. 8003 Nolu Sok. No:34, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Duran Ağa Konağı','','Karagöz Mah. Dayı Ahmet Ağa Sok. No:13, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Elif Hanım Konağı','','Bey Mah. Eski Sinema Sok. No:12, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Gülten Hanım Konağı','','Bey Mah. Eski Sinema Sok. No:7, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Aysel Hanım Konağı','','Bey Mah. Hanifioğlu Sok. No:11, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Beren Hanım Konağı','','Bey Mah. Aysel Abdullah Öğücü Sok. No:18, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Hotel Murat','','Şahveli Mah. İnönü Cad. No:53, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Arif Bey Konağı','','Akyol Mah. Prof. Dr. Metin Sözen Cad. No:16/1, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Konak Otel','','Karagöz Mah. İstasyon Cad. No:12, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Otel Gazi','','Savcılı Mah. Türkmen Cad. No:15, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Ali Bey Konağı','','Tışlaki Mah. Kafadar Sok. No:6, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Petek Hotel','','Karagöz Mah. Eski Saray Cad. No:1, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Bey Konağı Butik Otel','','Bey Mah. Bay Mahli Sok. No:1, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Büyük Murat Otel','','Karagöz Mah. Suburcu Cad. No:16/A, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Başkent Otel','','Savcılı Mah. Muhtar Göğüş Sok. No:17, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Turistik Belediye Oteli','','Saha Mah. Atatürk Bul. No:28/A, Nizip','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Hotel Efes','','Savcılı Mah. Türkmenler Cad. No:13, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],
  ['Doğa Hotel','','Bey Mah. Atatürk Bul. No:14/1, Şahinbey','HORECA · otel','https://gaziantep.ktb.gov.tr/TR-326479/basit-konaklama-turizm-isletmesi-belgeli-oteller.html'],

  // Food-sector premises in the Gaziantep Organized Industrial Zone directory.
  ['TUNAŞ Gıda Pazarlama','','Organize Sanayi Bölgesi, Celal Doğan Bulvarı No:5, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/1482.html'],
  ['Zenun Gıda','','OSB Aktoprak, 83523 Nolu Cad. No:24, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/4923.html'],
  ['Değirmenci Gıda','','OSB 83230 Nolu Cad. No:13, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/1580.html'],
  ['Danem Gıda','','OSB Kamil Şerbetçi Bulvarı No:4, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/5881.html'],
  ['Greennut Kuruyemiş','','OSB 83120 Nolu Cad. No:11, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/4699.html'],
  ['Meridyen Gıda','','5. OSB Göksüncük, 83539 Nolu Cad. No:16, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/430.html'],
  ['Tiryaki Tahıl','','3. OSB Kamil Şerbetçi Bulvarı No:4, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/4172.html'],
  ['Tat Makarnacılık','','1. OSB 83103 Nolu Cad. No:8, Şehitkamil','Fabrikalar','https://gaosb.org/tr/osb-firmalari/firma-detay/1281.html'],

  // Firms with unit addresses in the GATEM wholesale-food cooperative directory.
  ['Aykılıç Gıda','','GATEM Toptancılar Sitesi Sarı Ada 3. Blok No:36, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/'],
  ['Keskinler Gıda','','GATEM Toptancılar Sitesi Sarı Ada 3. Blok No:27, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/keskinler-gida-nakithihrsan-ve-ticltdsti'],
  ['Merpa Şeker','','GATEM Toptancılar Sitesi Yeşil Ada 5. Blok No:21, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/'],
  ['Orta Doğu Toptan Gıda','','GATEM Toptancılar Sitesi Yeşil Ada 2. Blok No:6, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/'],
  ['Saray Agro Gıda','','GATEM Toptancılar Sitesi A2 Blok No:41, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/'],
  ['Elğay Ticaret','','GATEM Toptancılar Sitesi Kırmızı Ada 1. Blok No:10, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/elgay-ticaret-toptan-gida-pazarlama-irfan-elgay'],
  ['Şevkat Gıda','','GATEM Toptancılar Sitesi Kırmızı Ada 3. Blok No:4/C, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/'],
  ['Özkayalar Baharat','','GATEM Toptancılar Sitesi Sarı Ada 2. Blok No:36, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/ozkayalar-baharat-gida-kimyevi-madtekssanve-ticltdsti'],
  ['Ölçer Ticaret','','GATEM Toptancılar Sitesi Kırmızı Ada 5. Blok No:4, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/olcer-ticaret'],
  ['Öztemiz Ticaret','','GATEM Toptancılar Sitesi Kırmızı Ada 5. Blok No:3/B, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/oztemiz-ticaret-faruk-oztemiz'],
  ['Öz Ticaret','','GATEM Toptancılar Sitesi Mavi Ada 2. Blok No:14, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/oz-ticaret-omer-oz'],
  ['Akay Gıda Pazarlama','','GATEM Toptancılar Sitesi Kırmızı Ada 6. Blok No:5, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/akay-gida-pazarlama-ve-insaat-asmetullah-akay'],
  ['Uğur Pazarlama','','GATEM Toptancılar Sitesi Sarı Ada 4. Blok No:7/A, Şehitkamil','Toptan ve dağıtım','https://gatemtoptangida.com/company/ugur-pazarlama-fatih-ugur'],
  ['Cesur Güzel Ticaret','','GATEM Toptancılar Sitesi Sarı Ada 1. Blok No:34, Şehitkamil','Toptan ve dağıtım','https://www.gatemtoptangida.com/firmalar/cesur-guzel-ticaret']
];

// Cafés: chain store locators, the Forum tenant directory, and the Gaziantep
// Gastronomy Guide. The guide's 2020 entries are flagged in the interface.
extraLocations.push(
  ['Starbucks','İbrahimli','Abdülkadir Aksu Bulvarı No:107/A, Şehitkamil','Kafeler','https://www.starbucks.com.tr/magazalar'],
  ['Starbucks','Prime Mall','Osmangazi Mah. Prof. Dr. Necmettin Erbakan Cad. 33. Sok. No:71, Prime Mall B-S-39, Şehitkamil','Kafeler','https://www.starbucks.com.tr/magazalar'],
  ['Starbucks','Forum Gaziantep','Yaprak Mah. İstasyon Cad. No:76, Forum Gaziantep AVM FF Blok L-24, Şehitkamil','Kafeler','https://www.starbucks.com.tr/magazalar'],
  ['Starbucks','Sanko Park','İsmet Rafet İşitmen Cad. No:223, Sanko Park AVM RZ-15, Şehitkamil','Kafeler','https://www.starbucks.com.tr/magazalar'],
  ['Starbucks','Iconova Konutları','Osmangazi Mah. 56003. Cad., Şehitkamil','Kafeler','https://www.starbucks.com.tr/magazalar'],
  ['Espressolab','Prime Cadde','15 Temmuz Mah. 148105 Nolu Cad. No:32, Şehitkamil','Kafeler','https://espressolab.com/kurumsal/magazalar/gaziantep-prime-cadde'],
  ['Espressolab','Osmangazi','Osmangazi Mah. Vehbi Dinçerler Cad. No:2, Şehitkamil','Kafeler','https://espressolab.com/kurumsal/magazalar/gaziantep-osmangazi'],
  ['Espressolab','Batıkent','Batıkent Mah. Eylül Plaza, Cemil Sait Barlas Cad. A Blok No:53/A, Şehitkamil','Kafeler','https://espressolab.com/kurumsal/magazalar/gaziantep-batikent'],
  ['Arabica Coffee House','Sanko Park','Mareşal Fevzi Çakmak Blv. Sanko Park AVM No:RZ18, Şehitkamil','Kafeler','https://arabicacoffee.com.tr/magaza/gaziantep-sankopark-avm'],
  ['Kahve Dünyası','Forum Gaziantep','Yaprak Mah. İstasyon Cad. No:76, Forum Gaziantep AVM Kat 1 No:118-119, Şehitkamil','Kafeler','https://www.forumgaziantep.com/restoran/kahve-dunyasi','0342 501 11 45'],
  ['Tahmis Kahvesi','','Suyabatmaz Mah. Buğday Pazarı Sok. No:8, Şahinbey','Kafeler','https://www.gaziantepgastronomy.com/listings/121/','0342 232 89 77'],
  ['Locca Cafe','','Emek Mah. Gazi Ali Düşün Cad. Ece Apt. No:13, Şehitkamil','Kafeler','https://www.gaziantepgastronomy.com/listings/45/','0342 322 97 77'],
  ['VLove','','Batıkent Mah. Kürşat Tüzmen Blv. Botanik Sitesi B Blok No:4, Şehitkamil','Kafeler','https://www.gaziantepgastronomy.com/listings/212/','0850 840 27 00'],
  ['Nostalji Cafe Restaurant','','Öğretmenevleri Mah. Günaydın Sok. No:24, Şahinbey','Kafeler','https://www.gaziantepgastronomy.com/listings/170/','0342 336 26 13'],
  ['Saklı Bahçe Cafe Restaurant','','Pancarlı Mah. Milli Egemenlik Cad., Şehitkamil','Kafeler','https://www.gaziantepgastronomy.com/listings/167/','0536 065 40 37'],
  ['Miks Lounge Cafe Restaurant','','Batıkent Mah. Adnan İnanıcı Cad. Sakıcı Plaza No:13/A, Şehitkamil','Kafeler','https://www.gaziantepgastronomy.com/listings/91/','0536 954 07 27'],
  ['Kaleoğlu Mağarası','','Karagöz Mah. Gümrük Cad. No:4, Şahinbey','Kafeler','https://www.gaziantepgastronomy.com/listings/113/','0342 220 58 54'],
  ['Millet Hanı','','Şekeroğlu Mah. Gümrük Cad. No:1, Şahinbey','Kafeler','https://www.gaziantepgastronomy.com/listings/112/','0535 597 62 53'],
  ['Tarihi Kır Kahvesi','','Seferpaşa Mah. Köprübaşı Sok. No:4, Şahinbey','Kafeler','https://www.gaziantepgastronomy.com/listings/109/','0342 220 71 79'],
  ['Antique House Cafe Restaurant','','Gazi Mah. Atatürk Kültür Parkı içi, Gezegen Evi yanı, Şehitkamil','Kafeler','https://www.gaziantepgastronomy.com/listings/72/','0342 336 55 11'],

  // Pastry and dessert outlets with a published branch or contact address.
  ['Orkide Pastanesi','Değirmiçem','Gazi Muhtar Paşa Blv. No:17, Şehitkamil','Pastane ve tatlı','https://www.orkidepastanesi.com.tr/magazalarimiz','0342 215 15 00'],
  ['Orkide Pastanesi','Atatürk','Atatürk Mah. Adnan İnanıcı Cad. No:8/J, Şehitkamil','Pastane ve tatlı','https://www.orkidepastanesi.com.tr/iletisim'],
  ['Özikizler Künefe','İbrahimli','Batıkent Mah. Kürşat Tüzmen Blv. No:31/A, Şehitkamil','Pastane ve tatlı','https://ozikizlerkunefe.com/ibrahimli-subesi.php','0342 341 51 70'],
  ['Özikizler Künefe','Üniversite','Yeditepe Mah. 102216. Cad. No:19/D, Şahinbey','Pastane ve tatlı','https://ozikizlerkunefe.com/universite-subesi.php','0342 501 12 12'],
  ['Özikizler Künefe','Karataş','Karataş Mah. 400. Cad. No:7, Şahinbey','Pastane ve tatlı','https://ozikizlerkunefe.com/karatas-subesi.php','0342 371 33 71'],
  ['Koçak Baklava','Merkez','Mücahitler Mah. Abdulkadir Behçet Cad. No:44, Şehitkamil','Pastane ve tatlı','https://www.kocakbaklava.com.tr/iletisim','444 27 55'],
  ['Koçak Baklava','Gazi Muhtar Paşa','Gazi Muhtar Paşa Blv. No:29/G, Şehitkamil','Pastane ve tatlı','https://www.kocakbaklava.com.tr/iletisim','0342 215 00 12'],
  ['Kare Baklava','İbrahimli','Batıkent Mah. Kürşat Tüzmen Blv. Gökdelen Apt. No:1/2, Şehitkamil','Pastane ve tatlı','https://www.karebaklava.com.tr/subeler.html','0342 341 15 15'],
  ['Kare Baklava','GATEM','Sanayi Mah. Erdoğan Ergönül Cad. No:57/1, Şehitkamil','Pastane ve tatlı','https://www.karebaklava.com.tr/subeler.html','0342 238 22 23'],
  ['Elmacıpazarı Güllüoğlu','Merkez','Karatarla Mah. Elmacı Pazarı No:4/A, Şahinbey','Pastane ve tatlı','https://www.elmacipazarigulluoglu.com/Iletisim-Bilgilerimiz','0342 231 21 05'],
  ['Elmacıpazarı Güllüoğlu','Gaziler','Suyabatmaz Mah. Gaziler Cad. No:1/F, Şahinbey','Pastane ve tatlı','https://www.elmacipazarigulluoglu.com/Iletisim-Bilgilerimiz','0342 230 55 56'],
  ['Elmacıpazarı Güllüoğlu','Gazi Muhtar','İncilipınar Mah. Prof. Muammer Aksoy Blv. Dünya İş Merkezi Altı No:34/B, Şehitkamil','Pastane ve tatlı','https://www.elmacipazarigulluoglu.com/Iletisim-Bilgilerimiz','0342 215 38 00'],
  ['Sahil Baklava ve Dondurma','','Mücahitler Mah. Mareşal Fevzi Çakmak Blv. No:110/B, Şehitkamil','Pastane ve tatlı','https://www.sahilbaklava.com.tr/','0342 322 70 75'],
  ['Cumba Baklava','','Emek Mah. Ali Nadi Ünler Blv. No:73/B, Şehitkamil','Pastane ve tatlı','https://cumbabaklava.com/Home/Contact','0530 515 27 27'],
  ['Çelebioğulları Baklava','Merkez','Kocaoğlan Mah. Demokrasi Blv. No:43, Şahinbey','Pastane ve tatlı','https://www.celebiogullari.com.tr/','444 83 27'],
  ['Katmerci Abdo Usta','','Seferpaşa Mah. Dayı Ahmet Ağa Sok. No:42/A, Şahinbey','Pastane ve tatlı','https://www.gaziantepgastronomy.com/listings/146/','0342 231 35 35'],
  ['Katmerci Zekeriya Usta','','Çukur Mah. Bay Hilmi Geçidi No:16/C-D, Şahinbey','Pastane ve tatlı','https://www.gaziantepgastronomy.com/listings/145/','0342 230 09 71'],
  ['Ketçi Dondurma','','İncilipınar Mah. Ali Fuat Cebesoy Blv. No:37, Şehitkamil','Pastane ve tatlı','https://www.gaziantepgastronomy.com/listings/215/','0342 999 02 09']
);

// Add usable addresses to the existing restaurant discovery records; no duplicates.
for (const [name, address, guideId, phone] of [
  ['Assado Kasapsteak House','Batıkent Mah. Vehbi Dinçerler Cad. Balta Konutları Altı No:2/B, Şehitkamil','96','0342 341 09 00'],
  ['Koyu Mavi Balık Restaurant','121071 Nolu Sok. Alleben Göleti içi No:34, Şahinbey','161','0537 982 40 40'],
  ['Bayazhan Bistro','Akyol Mah. Atatürk Blv. No:119/1, Şahinbey','21','0342 271 98 98'],
  ['Ayyuş Hanım Konağı','Gazi Mah. Botanik Bahçesi, Şehitkamil','217','0342 339 08 00'],
  ['Treff Restaurant','Öğretmenevleri Mah. Engelliler Parkı, Şahinbey','169','0342 339 06 66']
]) {
  const existing = extraLocations.find(store => store[0] === name);
  if (existing && !existing[2]) {
    existing[2] = address;
    existing[4] = 'https://www.gaziantepgastronomy.com/listings/' + guideId + '/';
    existing[5] = phone;
  }
}
