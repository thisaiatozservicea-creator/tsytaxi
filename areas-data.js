/* TSY TAXI area database. Format per line: Tamil|English|street1;street2;...
   Add verified streets after the 2nd "|". A trailing "?" on the English name = spelling needs verification.
   Prices are intentionally not stored. */
const RAW = `சாத்தான்குளம்|Sathankulam|R.C. Sannathy Street;Pillayar Koil Street;Alagamman Koil Street;Puthu Veda Koil Street;Mathank Koil Street;Krishnan Koil Street;Sami Sannathy Street;Nazareth Road;Nagercoil Main Road
தெற்கு உடைபிறப்பு|Therku Udaipirappu?
மணி நகர்|Mani Nagar
சுண்டங்கோட்டை|Sundankottai
அன்பின்நகரம்|Anbin Nagaram
நாரையன்குடியிருப்பு|Naraiyankudiyiruppu
மெய்யூர்|Meiyur
படுக்கப்பத்து|Padukkapathu
அழகப்புரம்|Alagapuram
பிச்சிவிளை|Pichivilai
தாண்டவன்காடு|Thandavankadu
மாதவன்குறிச்சி|Madhavankurichi
சிறுநாடார்குடியிருப்பு|Sirunadarkudiyiruppu
சித்தன்குடியிருப்பு|Sithankudiyiruppu
உத்திரமாடன் குடியிருப்பு|Uthiramadan Kudiyiruppu
கொட்டங்காடு|Kottangadu
நன்னியூர்|Nanniyur
எள்ளுவிளை|Elluvilai
அமராபுரம்|Amarapuram
கூடல்நகர்|Koodal Nagar
மணப்பாடு|Manapad
குலசை|Kulasai
கருமாவிளை|Karumavilai
பள்ளிப்பத்து|Pallipathu
கந்தபுரம்|Kandapuram
பிறைகுடியிருப்பு|Piraikudiyiruppu
அப்புவிளை|Appuvilai
காரம்பாடு|Karampadu
இடையன்குடி|Idaiyankudi
அருள்நகர்|Arul Nagar
ஆனைகுடி விலக்கு|Anaikudi Vilakku
ஆனைகுடி|Anaikudi
உப்பு அச்சம்பாடு|Uppu Achampadu
இலக்கரிவிளை|Ilakkarivilai?
கடகுளம்|Kadakulam
வெம்மணங்குடி|Vemmanangudi
உவரி|Uvari
கூட்டப்பனை|Koottapanai
டாட்டா குடியிருப்பு|Tata Kudiyiruppu
கூடுதாழை|Kooduthazhai
குஞ்சன்விளை|Kunjanvilai
குட்டம்|Kuttam
குட்டம் தோப்புவிளை|Kuttam Thoppuvilai
V.V. காலேஜ்|V.V. College
தஞ்சை நகரம்|Thanjai Nagaram
பண்டாரபுரம்|Pandarapuram
சண்முகபுரம்|Shanmugapuram
மகாதேவன்குளம்|Mahadevankulam
அந்தோணியார்புரம்|Anthoniyarpuram
தொட்டிகாரன்விளை|Thottikaaranvilai
சுவிசேஷபுரம்|Suviseshapuram
சுப்பிரமணியபுரம்|Subramaniyapuram
இட்டமொழி புதூர்|Ittamozhi Puthur
இட்டமொழி|Ittamozhi
பெருமனை|Perumanai
சங்கரன்குடியிருப்பு|Sankarankudiyiruppu
ஞானியார்குடியிருப்பு|Gnaniyarkudiyiruppu
புதுக்குளம்|Pudukkulam
இரட்டை கிணறு|Irattai Kinaru
வெங்கட்ராயபுரம்|Venkatarayapuram
கொம்பன்குளம்|Kombankulam
கீழக்குளம்|Keezhakulam
அமுதுண்ணாங்குடி|Amuthunnangudi
செட்டிக்குளம்|Chettikulam
நெடுங்குளம்|Nedungulam
பேய்குளம்|Peikulam
விஜய அச்சம்பாடு|Vijaya Achampadu
மேல பண்டாரபுரம்|Mela Pandarapuram
ஆண்டானகுளம்|Aandanakulam?
வடக்கு விஜயநாராயணம்|Vadakku Vijayanarayanam
பட்டஞ்சேரி|Pattanjeri?
தினையூரணி|Thinaiyurani?
காரியாண்டி|Kariyandi
வவ்வாழ்புரம்|Vavvazhpuram?
I.T.I|I.T.I
ரோச்மாநகர்|Roachmanagar?
ஜோதிக்காவிளை|Jothikkavilai?
முதுமொத்தன்மொழி|Muthumoththanmozhi
காரிகோவில்|Karikovil
குண்டல்|Kundal
காளிகுமாரபுரம்|Kalikumarapuram
செம்பொன்விளை|Semponvilai
கோடாவிளை|Kodavilai
எருமைக்குளம்|Erumaikulam
தலைவன்விளை|Thalaivanvilai
பசுவழி|Pasuvazhi
தங்கம்மாள்புரம்|Thangammalpuram
ஆயன்குளம்|Ayankulam
சொக்கலிங்கபுரம்|Sokkalingapuram
கரைச்சுத்துப்புதூர்|Karaichuthuputhur
புலிமான்குளம்|Pulimankulam
இராமன்குடி|Ramankudi
நவ்வலடி|Navvaladi?
வல்லான்விளை|Vallanvilai
தத்துவநேரி|Thathuvaneri?
கல்விளை|Kalvilai
இரமதபுரம்|Ramathapuram?
குடுயர்ந்தான்விளை|Kuduyarndhanvilai?
தோப்புவிளை|Thoppuvilai
ஆத்தாங்கரைப்பள்ளிவாசல்|Aathankarai Pallivasal
சங்கனாபுரம்|Sanganapuram
தோட்டாவிளை|Thottavilai
முருகானந்தபுரம்|Muruganandapuram
கூத்தன்குழி|Koothankuzhi
ஆவுடையாள்புரம்|Avudaiyalpuram
தில்லைவனத்தோப்பு|Thillaivanathoppu
விஜயாபதி|Vijayapathi
செல்வமருதூர் காலனி|Selvamarudhur Colony
மடத்தச்சம்பாடு|Madathachampadu
நாடார் அச்சம்பாடு|Nadar Achampadu
பெத்தலேகம்|Bethlehem
மருதநாச்சிவிளை|Marudhanachivilai
செட்டியார் பண்ணை|Chettiyar Pannai
தச்சன்விளை|Thachanvilai
குட்டிகலசன்விளை|Kuttikalasanvilai
பனைவிளை|Panaivilai
அதிசயபுரம்|Athisayapuram
கரிசல்|Karisal
புத்தன்தருவை|Puthantharuvai
மணல்மாதாகோவில்|Manal Matha Kovil
செட்டிவிளை|Chettivilai
பெரியதாழை|Periyathazhai
முருகேசபுரம்|Murugesapuram
அழகியவிளை|Azhagiyavilai
தேரிவிளை|Therivilai
இடைச்சிவிளை விலக்கு|Idaichivilai Vilakku
இடைச்சிவிளை வடக்குதெரு|Idaichivilai Vadakku Theru
பூவன்விளை|Poovanvilai
ஆனந்தவிளை விலக்கு|Anandhavilai Vilakku
மோடிநகர்|Modi Nagar
ஆனந்தவிளை|Anandhavilai
பொட்டல்விளை|Pottalvilai
பூச்சிக்காடு விலக்கு|Poochikadu Vilakku
பூச்சிக்காடு|Poochikadu
மேட்டுவிளை|Mettuvilai
பூவுடையார்புரம்|Poovudaiyarpuram
தாமரைமொழி|Thamaraimozhi
நடுவக்குறிச்சி|Naduvakurichi
பிரகாசபுரம்|Pirakasapuram
சாலைபுதூர்|Salaiputhur
சாமிதோப்பு|Samithoppu
அடப்புவிளை|Adappuvilai
சிறப்பூர்|Sirappur
விஜயராமபுரம்|Vijayaramapuram
நல்லூர்|Nallur
சௌக்கியபுரம்|Saukkiyapuram
போலையர்புரம்|Polaiyarpuram
வாலத்தூர்|Valathur
பொத்தகாலன்விளை (முதலூர்)|Pothakalanvilai (Mudalur)
முதலூர்|Mudalur
சுப்புராயபுரம்|Subburayapuram
கடாட்சபுரம்|Kadatchapuram
வேப்பன்காடு|Veppankadu
மெஞ்ஞானபுரம்|Mejnanapuram
தட்டார்மடம்|Thattarmadam
வைரவம்|Vairavam
கொம்மடிக்கோட்டை|Kommadikottai
சொக்கன்குடியிருப்பு|Sokkankudiyiruppu
சவேரியாபுரம்|Saveriyapuram
உசரத்துக்குடியிருப்பு|Usarathukudiyiruppu
இடிந்தகரை|Idinthakarai
கூடன்குளம்|Koodankulam
பார்க்கனேரி|Parkaneri?
திருவம்பலாபுரம்|Thiruvambalapuram
ஆத்துக்குறிச்சி|Aathukurichi
சிதம்பராபுரம்|Chidambarapuram
வட்டவிளை|Vattavilai
உதயத்தூர்|Udayathur
நந்தன்குளம்|Nandhankulam
மருச்சிகட்டி|Maruchikatti
பெட்டைக்குளம்|Pettaikulam
பெருங்குளம்|Perungulam
உறுமன்குளம்|Urumankulam
கைலாசபேரி|Kailasaperi
முடவன்குளம்|Mudavankulam
சீலாத்திகுளம்|Seelaththikulam
இராதாபுரம்|Radhapuram
அணைக்கரை|Anaikkarai
பெருனாங்குளம்|Perunankulam?
கஸ்தூரிரெங்கபுரம்|Kasthurirengapuram
செல்வி மஹால்|Selvi Mahal
குமாரபுரம்|Kumarapuram
வாழைத்தோட்டம்|Vazhaithottam
தெற்கு ஏறந்தை|Therku Eranthai
மன்னார்புரம்|Mannarpuram
இராமானுஜபுரம்|Ramanujapuram
துவரம்பாடு|Thuvarampadu
பட்டரைகட்டிவிளை|Pattaraikattivilai
சங்கனாங்குளம்|Sanganankulam
சிவந்தியாபுரம்|Sivanthiyapuram
தெற்கு விஜயநாராயணம்|Therku Vijayanarayanam
வடக்கு ஏறாந்தை|Vadakku Eranthai
நாலந்துலா|Nalanthula
INS|INS
கக்கன்நகர்|Kakkan Nagar
பரப்பாடி|Parappadi
ஏமன்குளம்|Yemankulam
நாங்குநேரி|Nanguneri
டோல்கேட்|Toll Gate
நம்பிக்குறிச்சி|Nambikurichi
மிட்டாதார்குளம்|Mittadharkulam
கோட்டைக்கருங்குளம்|Kottaikarungulam
கும்பிகுளம்|Kumbikulam
சமூகரெங்கபுரம்|Samookarengapuram
துறைகுடியிருப்பு|Thuraikudiyiruppu
கள்ளிகுளம்|Kallikulam
மடப்புரம்|Madappuram
வள்ளியூர்|Valliyur`;
const TSY_AREAS = RAW.split("\n").map(l=>{
  const [ta,en,st]=l.split("|"); const chk=en.endsWith("?");
  return {area:en.replace(/\?$/,""), areaTamil:ta, check:chk,
    streets:(st?st.split(";"):[]).map(n=>({name:n.trim(),nameTamil:"",verified:true}))};
}).sort((a,b)=>a.area.localeCompare(b.area));
