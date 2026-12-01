/* LM-SCM 2027 — the congress series, for the Previous Congresses page.
   One line per congress. To add a year, copy the last line and change it.
   city must match a key in LMSCM_CITIES; venue (Istanbul only) must match a key in LMSCM_VENUES.
   online: true marks a congress held fully online; next: true marks the upcoming congress. */

window.LMSCM_CONGRESSES = [
  {"edition": 1, "year": "2003", "dates": "30 Jun–1 Jul 2003", "days": "Mon–Tue", "host": "Bahçeşehir University", "partners": "Robert Morris University (USA)", "city": "Istanbul", "venue": "polat"},
  {"edition": 2, "year": "2004", "dates": "2–3 Nov 2004", "days": "Tue–Wed", "host": "Dokuz Eylül University", "partners": "City of London University (UK)", "city": "Izmir"},
  {"edition": 3, "year": "2005", "dates": "23–24 Oct 2005", "days": "Sun–Mon", "host": "Galatasaray University", "partners": "Paris 1 University – Sorbonne (France)", "city": "Istanbul", "venue": "polat"},
  {"edition": 4, "year": "2006", "dates": "29–30 Nov 2006", "days": "Wed–Thu", "host": "İzmir Ekonomi University", "partners": "Miskolc University (Hungary); Belgrade University (Serbia)", "city": "Izmir"},
  {"edition": 5, "year": "2007", "dates": "8–9 Nov 2007", "days": "Thu–Fri", "host": "Okan University", "partners": "Berlin Technical University (Germany)", "city": "Istanbul", "venue": "marmara"},
  {"edition": 6, "year": "2008", "dates": "6–7 Nov 2008", "days": "Thu–Fri", "host": "Istanbul Bilgi University", "partners": "Neu-Ulm University (Germany)", "city": "Istanbul", "venue": "marmara"},
  {"edition": 7, "year": "2009", "dates": "5–6 Nov 2009", "days": "Thu–Fri", "host": "Yıldız Technical University", "partners": "Katowice University of Economics (Poland); Ahmet Yesevi University", "city": "Istanbul", "venue": "marmara"},
  {"edition": 8, "year": "2010", "dates": "4–5 Nov 2010", "days": "Thu–Fri", "host": "Maltepe University", "partners": "Zaragoza Logistics Center (Spain)", "city": "Istanbul", "venue": "marmara"},
  {"edition": 9, "year": "2011", "dates": "27–29 Oct 2011", "days": "Thu–Sat", "host": "Yaşar University", "partners": "Michigan State University (USA)", "city": "Çeşme"},
  {"edition": 10, "year": "2012", "dates": "8–9 Nov 2012", "days": "Thu–Fri", "host": "Kemerburgaz University", "partners": "Duisburg-Essen University (Germany)", "city": "Istanbul", "venue": "cevahir"},
  {"edition": 11, "year": "2013", "dates": "7–9 Nov 2013", "days": "Thu–Sat", "host": "Kayseri Melikşah University", "partners": "Ghent University (Belgium); West Chester University (USA)", "city": "Nevşehir"},
  {"edition": 12, "year": "2014", "dates": "30–31 Oct 2014", "days": "Thu–Fri", "host": "Istanbul Technical University", "partners": "Université Catholique de Louvain (Belgium)", "city": "Istanbul", "venue": "elite"},
  {"edition": 13, "year": "2015", "dates": "22–23 Oct 2015", "days": "Thu–Fri", "host": "Izmir University", "partners": "European Logistics Association (BVL) Chapter Istanbul", "city": "Izmir"},
  {"edition": 14, "year": "2016", "dates": "1–2 Dec 2016", "days": "Thu–Fri", "host": "Ege University", "partners": "Georgia State University (USA)", "city": "Izmir"},
  {"edition": 15, "year": "2017", "dates": "19–20 Oct 2017", "days": "Thu–Fri", "host": "Istanbul Doğuş University", "partners": "University of Bridgeport (USA); Cranfield University (UK)", "city": "Istanbul", "venue": "dogus"},
  {"edition": 16, "year": "2018", "dates": "18–20 Oct 2018", "days": "Thu–Sat", "host": "Pamukkale University", "partners": "NC State University (USA)", "city": "Denizli"},
  {"edition": 17, "year": "2019", "dates": "17–18 Oct 2019", "days": "Thu–Fri", "host": "Beykoz University", "partners": "Jacobs University (Germany)", "city": "Istanbul", "venue": "beykoz"},
  {"edition": 18, "year": "2020", "dates": "15–16 Oct 2020", "days": "Thu–Fri", "host": "Gaziantep University", "partners": "Poznan University of Economics and Business (Poland)", "city": "Gaziantep"},
  {"edition": 19, "year": "2021", "dates": "21–22 Oct 2021", "days": "Thu–Fri", "host": "Gaziantep University", "partners": "Hasan Kalyoncu University (Türkiye); Poznan University of Economics and Business (Poland)", "online": true, "city": "Gaziantep"},
  {"edition": 20, "year": "2022", "dates": "20–21 Oct 2022", "days": "Thu–Fri", "host": "Beykent University", "partners": "Kiel University of Applied Sciences, Faculty of Business Management (Germany)", "city": "Istanbul", "venue": "beykent"},
  {"edition": 21, "year": "2023", "dates": "19–20 Oct 2023", "days": "Thu–Fri", "host": "Hasan Kalyoncu University", "partners": "Kyrgyz-Turkish Manas University (Kyrgyzstan); Panevėžio Kolegija (Lithuania)", "city": "Gaziantep"},
  {"edition": 22, "year": "2024", "dates": "17–18 Oct 2024", "days": "Thu–Fri", "host": "İstinye University", "partners": "State University of New York (USA); Yuan Ze University (Taiwan)", "city": "Istanbul", "venue": "istinye"},
  {"edition": 23, "year": "2025", "dates": "16–17 Oct 2025", "days": "Thu–Fri", "host": "Istanbul Topkapı University", "partners": "Cranfield University (UK)", "city": "Istanbul", "venue": "topkapi"},
  {"edition": 24, "year": "2026", "dates": "15–16 Oct 2026", "days": "Thu–Fri", "host": "Piri Reis University", "partners": "National and Kapodistrian University of Athens (Greece)", "city": "Istanbul", "venue": "pirireis"},
  {"edition": 25, "year": "2027", "dates": "14–15 Oct 2027", "days": "Thu–Fri", "host": "Istanbul University-Cerrahpaşa", "partners": "", "next": true, "city": "Istanbul", "venue": "iuc"},
];

/* Host cities: [longitude, latitude, side of the marker where the label goes]. */
window.LMSCM_CITIES = {
  "Istanbul": [28.98, 41.01, "top"],
  "Izmir": [27.14, 38.42, "right"],
  "Çeşme": [26.3, 38.32, "bottom"],
  "Denizli": [29.09, 37.78, "bottom"],
  "Nevşehir": [34.71, 38.62, "top"],
  "Gaziantep": [37.38, 37.07, "top"],
};

/* Istanbul venues. at: [longitude, latitude] from OpenStreetMap. exact: false when the campus used is not recorded,
   in which case the marker sits at the university's main campus. */
window.LMSCM_VENUES = {
  polat: {"name": "Polat Renaissance Hotel", "area": "Yeşilyurt, Bakırköy", "side": "Europe", "type": "hotel", "exact": true, "at": [28.83932, 40.95935]},
  marmara: {"name": "The Marmara Hotel", "area": "Taksim, Beyoğlu", "side": "Europe", "type": "hotel", "exact": true, "at": [28.98634, 41.03644]},
  cevahir: {"name": "Grand Cevahir Hotel", "area": "Bomonti, Şişli", "side": "Europe", "type": "hotel", "exact": true, "at": [28.98198, 41.06295]},
  elite: {"name": "Elite World Hotel", "area": "Taksim, Beyoğlu", "side": "Europe", "type": "hotel", "exact": true, "at": [28.98365, 41.04057]},
  dogus: {"name": "Doğuş University", "area": "Ümraniye", "side": "Asia", "type": "campus", "exact": false, "at": [29.17623, 41.00164]},
  beykoz: {"name": "Beykoz University, Kavacık Campus", "area": "Kavacık, Beykoz", "side": "Asia", "type": "campus", "exact": true, "at": [29.09427, 41.09195]},
  beykent: {"name": "Beykent University", "area": "Sarıyer", "side": "Europe", "type": "campus", "exact": false, "at": [29.00379, 41.11739]},
  istinye: {"name": "İstinye University, Vadi Campus", "area": "Ayazağa, Sarıyer", "side": "Europe", "type": "campus", "exact": true, "at": [28.98615, 41.10533]},
  topkapi: {"name": "Istanbul Topkapı University, Kazlıçeşme Campus", "area": "Kazlıçeşme, Zeytinburnu", "side": "Europe", "type": "campus", "exact": true, "at": [28.90935, 40.98811]},
  pirireis: {"name": "Piri Reis University", "area": "Tuzla", "side": "Asia", "type": "campus", "exact": true, "at": [29.28955, 40.81657]},
  iuc: {"name": "Istanbul University-Cerrahpaşa, Avcılar Campus", "area": "Avcılar", "side": "Europe", "type": "campus", "exact": true, "at": [28.72269, 40.98853]},
};
