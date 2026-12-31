/* Κατάλογος λαών ανά ήπειρο και χώρα. Κάθε χώρα: [κωδικός, πηγή, "όνομα; όνομα:πληθυσμός; ..."].
   Οι λαοί του άτλαντα μπαίνουν αυτόματα από τις περιοχές τους. Πηγή "GEN" = χωρίς έλεγχο. */
const DIR_SRC = {
 US:["Wikipedia, κατάλογος αναγνωρισμένων φυλών (48 πολιτείες). Η Αλάσκα χωρίς έλεγχο","Wikipedia, list of recognized tribes (48 states). Alaska not checked","https://en.wikipedia.org/wiki/List_of_federally_recognized_tribes_in_the_contiguous_United_States"],
 CA:["Wikipedia, κατάλογος λαών των Πρώτων Εθνών","Wikipedia, list of First Nations peoples","https://en.wikipedia.org/wiki/List_of_First_Nations_peoples"],
 MX:["Wikipedia, ιθαγενείς λαοί του Μεξικού","Wikipedia, Indigenous peoples of Mexico","https://en.wikipedia.org/wiki/Indigenous_peoples_of_Mexico"],
 BR:["Instituto Socioambiental, γενικός πίνακας λαών","Instituto Socioambiental, general table of peoples","https://pib.socioambiental.org/pt/Quadro_Geral_dos_Povos"],
 CO:["Απογραφή Κολομβίας 2018, μέσω Wikipedia","Colombia census 2018, via Wikipedia","https://en.wikipedia.org/wiki/Indigenous_peoples_in_Colombia"],
 PE:["Wikipedia, ιθαγενείς λαοί του Περού","Wikipedia, Indigenous peoples of Peru","https://en.wikipedia.org/wiki/Indigenous_peoples_of_Peru"],
 BO:["Wikipedia, ιθαγενείς λαοί της Βολιβίας","Wikipedia, Indigenous peoples in Bolivia","https://en.wikipedia.org/wiki/Indigenous_peoples_in_Bolivia"],
 AR:["Απογραφή Αργεντινής 2022, μέσω Wikipedia","Argentina census 2022, via Wikipedia","https://en.wikipedia.org/wiki/Indigenous_peoples_in_Argentina"],
 VE:["Wikipedia, ιθαγενείς λαοί της Βενεζουέλας","Wikipedia, Indigenous peoples in Venezuela","https://en.wikipedia.org/wiki/Indigenous_peoples_in_Venezuela"],
 WL:["Wikipedia, κατάλογος ιθαγενών λαών (επιλογή)","Wikipedia, list of Indigenous peoples (selection)","https://en.wikipedia.org/wiki/List_of_Indigenous_peoples"],
 GEN:["Από γενικές γνώσεις, χωρίς έλεγχο σε πηγή","From general knowledge, not checked against a source",""]
};
const DIR = [
[["Βόρεια Αμερική","North America"],[
 ["CA","CA","Shíshálh; Squamish; Pentlatch; Qualicum; Comox; Hwlitsum; Snuneymuxw; Snaw-naw-as; Cowichan; Penelakut; Musqueam; Tsleil-Waututh; Katzie; Kwantlen; Kwikwetlem; Snokomish; Tsawwassen; Sts'Ailes; Stó:lō; Qayqayt; Nuxalk; Tsimshian; Haida; Nuu-chah-nulth; Ditidaht; Pacheedaht; Kwakwaka'wakw; Haisla; Heiltsuk; Wuikinuxv; Tsetsaut; Ojibwe; Blackfoot; Dene; Nakoda; Tsuut'ina; Ktunaxa; Syilx; Sinixt; St'at'imc; Nicola; Nlaka'pamux; Secwepemc; Cree; Dakelh; Chipewyan; Sahtu; Slavey; Yellowknives; Dane-zaa; Gwich'in; Hän; Kaska; Sekani; Tagish; Tahltan; Tlingit; Tsilhqot'in; Southern Tutchone; Northern Tutchone; Abenaki; Innu; Naskapi; Wolastoqiyik; Mi'kmaq; Passamaquoddy; Wyandot; Iroquois"],
 ["US","US","Alabama; Assiniboine; Bannock; Biloxi; Cahto; Cahuilla; Catawba; Cayuga; Chehalis; Chemehuevi; Chickahominy; Chitimacha; Chukchansi; Coast Miwok; Coeur d'Alene; Coos; Coquille; Coushatta; Cowlitz; Cupeño; Goshute; Havasupai; Hoh; Hualapai; Iowa; Kalispel; Kaw; Karuk; Kickapoo; Klamath; Kootenai; Kumeyaay (Diegueño); Lumbee; Luiseño; Lummi; Maidu; Makah; Maliseet; Maricopa; Mattaponi; Menominee; Miami; Miccosukee; Miwok; Modoc; Mohave; Mohawk; Mohegan; Mono; Muckleshoot; Munsee; Nansemond; Narragansett; Nisqually; Nomlaki; Nooksack; Oneida; Onondaga; Otoe; Missouria; Ottawa; Pamunkey; Passamaquoddy; Penobscot; Peoria; Pit River; Pomo; Ponca; Puyallup; Quapaw; Quechan; Quileute; Quinault; Rappahannock; Salish; Samish; Seneca; Serrano; Shinnecock; Skagit; Skokomish; Snoqualmie; S'Klallam; Spokane; Squaxin; Stillaguamish; Suiattle; Suquamish; Swinomish; Tawakoni; Tolowa; Tunica; Tuscarora; Waco; Wailaki; Washoe; Wichita; Wintun; Wiyot; Yakama; Yavapai; Yurok; Unangan (Aleut); Alutiiq; Yup'ik; Cup'ik; Iñupiat; Eyak; Ahtna; Dena'ina; Deg Hit'an; Gwich'in; Hän; Holikachuk; Koyukon; Tanana; Upper Kuskokwim; Tsimshian"],
 ["GL","GEN","Kalaallit; Tunumiit; Inughuit"],
 ["MX","MX","Mazahua; Mazatec; Huastec; Ch'ol; Chinantec; Mixe; Tlapanec; Mayo; Zoque; Chontal Maya; Popoluca; Chatino; Amuzgo; Tojolabal; Tepehuan; Triqui; Popoloca; Cora; Mam; Cuicatec; Huave; Tepehua; Q'anjob'al; Chontal of Oaxaca; Pame; Chichimeca Jonaz; Huarijío; Chuj; Chocho; Tacuate; Mexicanero; Ocuiltec; Pima Bajo; Jakaltek; Q'eqchi'; Lacandon; Ixcatec; K'iche'; Mocho'; Kaqchikel; Paipai; Tohono O'odham; Cocopah; Kumiai; Kickapoo; Cochimí; Ixil; Kiliwa; Awakatek"]
]],
[["Κεντρική Αμερική και Καραϊβική","Central America and the Caribbean"],[
 ["GT","GEN","K'iche'; Q'eqchi'; Kaqchikel; Mam; Poqomchi'; Poqomam; Tz'utujil; Achi; Ixil; Q'anjob'al; Akatek; Popti' (Jakaltek); Chuj; Awakatek; Chalchitek; Ch'orti'; Itza'; Mopan; Sakapultek; Sipakapense; Tektitek; Uspantek; Xinka; Garifuna"],
 ["BZ","GEN","Mopan; Q'eqchi'; Garifuna"],["SV","GEN","Nahua-Pipil; Cacaopera"],
 ["HN","GEN","Maya Ch'orti'; Tolupan; Pech; Tawahka; Nahua; Garifuna"],
 ["NI","GEN","Mayangna; Rama; Garifuna; Chorotega; Matagalpa; Xiu-Sutiaba; Nahoa"],
 ["CR","GEN","Bribri; Cabécar; Brunca (Boruca); Ngäbe; Huetar; Maleku; Chorotega; Térraba"],
 ["PA","GEN","Buglé; Emberá; Wounaan; Naso; Bribri"],
 ["CU","GEN","Taíno"],["DO","GEN","Taíno"],["HT","GEN","Taíno"],["PR","GEN","Taíno"],["DM","GEN","Kalinago"],["VC","GEN","Kalinago; Garifuna"],["TT","GEN","Santa Rosa First Peoples"]
]],
[["Νότια Αμερική","South America"],[
 ["AR","AR","Comechingón:27509; Huarpe:25615; Mocoví:18231; Aymara:19247; Quechua:52154; Rankulche:14133; Tonocoté:10608; Humahuaca (Omaguaca):10605; Atacama:6818; Pilagá:6169; Chané:3296; Chorote:3238; Sanavirón:3088; Lule:2851; Lule Vilela:2303; Puelche:2260; Ocloya:1818; Chaná:1590; Tastil:1391; Chicha:1024; Guaycurú:1006; Querandí:964; Nivaclé:878; Vilela:863; Abipón:817; Tapiete:654; Tilián:446; Corundí:387; Toara:299; Fiscara:255; Guarayo:155; Minuane:69; Iogys:49; Churumata:47; Jujuí:41; Michilingüe:28; Chonos:16; Maká:13; Haush:6; Ansilta:2"],
 ["BO","BO","Uru-Murato; Araona; Ayoreo; Baure; Bororo; Canichana; Cavineños; Cayubaba; Chácobo; Chané; Chipaya; Chiquitano; Ese Ejja; Guarayu; Guató; Ignaciano; Itene; Itonama; Kallawaya; Leco; Machinere; Movima; Nivaclé; Pacahuara; Paunaka; Pauserna; Kolla; Reyesano; Shinabo; Sirionó; Tacana; Tapieté; Toba; Toromona; Trinitario; Tsimané; Uru; Yaminawá; Yuqui; Yuracaré"],
 ["BR","BR","Aikanã; Aikewara; Akawaio; Akuriyó; Amanayé; Amondawa; Anacé; Anambé; Anapuru Muypurá; Aparai; Apiaká; Apinayé; Apurinã; Apyãwa; Aranã; Arapaso; Arapium; Arara; Arara da Volta Grande do Xingu; Arara do Rio Amônia; Arara do Rio Branco; Arara Shawãdawa; Arara Vermelha; Araweté; Arekuna; Arikapú; Aruá; Arutani; Ashaninka; Asurini do Tocantins; Asurini do Xingu; Atikum; Avá-Canoeiro; Awa Guajá; Aweti; Aymara; Ayoreo; Bakairi; Balatiponé (Umutina); Banawá; Baniwa; Bará; Barasana; Baré; Boe (Bororo); Bora; Borari; Canela Apanyekrá; Canela Memortumré; Cara Preta; Chamacoco; Charrúa; Chiquitano; Cinta Larga; Dâw; Deni; Desana; Djeoromitxí; Enawenê-nawê; Fulkaxó; Fulni-ô; Galibi Kali'na; Galibi-Marworno; Gamela; Gavião Akrãtikatêjê; Gavião Kykatejê; Gavião Parkatêjê; Gavião Pykopjê; Guarasugwe; Guató; Gueguê do Sangue; Hi-merimã; Hixkaryana; Huni Kuin (Kaxinawá); Hupd'äh; Ikolen; Ikpeng; Ingarikó; Iny Karajá; Iranxe Manoki; Jamamadi; Jaraqui; Jarawara; Javaé; Jenipapo-Kanindé; Jiahui; Jiripancó; Ka'apor; Kadiwéu; Kahyana; Kaimbé; Kaixana; Kajkwakratxi (Tapayuna); Kalabaça; Kalankó; Kalapalo; Kamaiurá; Kamba; Kambeba; Kambiwá; Kampé; Kanamari; Kanela do Araguaia; Kanindé; Kanoê; Kantaruré; Kapinawa; Karajá do Norte; Karapanã; Karapotó; Kararayana; Karipuna de Rondônia; Karipuna do Amapá; Kariri; Kariri-Xokó; Karitiana; Kariú-Kariri; Karo; Karuazu; Kassupá; Katokinn; Katuenayana; Katukina do Rio Biá; Katukina Pano; Katxuyana; Kawaiwete (Kaiabi); Kaxarari; Kaxixó; Khisêtjê; Kinikinau; Kiriri; Koiupanká; Koripako; Korubo; Kotiria; Krahô; Krahô-Kanela; Krenak; Krenyê; Krepynkatejê; Krikatí; Kubeo; Kuikuro; Kujubim; Kulina; Kulina Pano; Kumaruara; Kuruaya; Kwazá; Lakondê; Makuna; Makurap; Manchineri; Maraguá; Marubo; Matipu; Matis; Matsés; Mawayana; Maytapu; Mehinako; Menky Manoki; Migueleno; Miranha; Mirity-tapuya; Mukurin; Mura; Nadöb; Nahukwá; Nambikwara; Naruvotu; Nawa; Nesú; Nukini; Ofaié; Okoymoyana; Oro Win; Palikur; Panará; Pankaiuká; Pankará; Pankararé; Pankararu; Pankaru; Parakanã; Paresí; Parintintin; Patamona; Pataxó Hã-Hã-Hãe; Paumari; Payayá; Pipipã; Pirahã; Piripkura; Pitaguary; Puri; Puruborá; Puyanawa; Quechua; Rikbaktsa; Sakurabiat; Salamãi; Sapará; Sateré Mawé; Shanenawa; Siriano; Surui Paiter; Tabajara; Tapajó; Tapeba; Tapuia; Tapuia Tarairiú; Tapuya Kariri; Tariana; Taurepang; Tembé; Tenharim; Tikmu'un (Maxakali); Tingui Botó; Tiriyó; Torá; Tremembé; Truká; Trumai; Tsohom-dyapa; Tubiba-Tapuia; Tukano; Tumbalalá; Tunayana; Tupaiú; Tupari; Tupiniquim; Turiwara; Tuxá; Tuxi; Tuyuka; Txikiyana; Uru-Eu-Wau-Wau; Waikhana (Pira-tapuya); Waiwai; Wajãpi; Wajuru; Wapichana; Warao; Warekena; Wari'; Wassu; Wauja; Wayana; Witoto; Xakriabá; Xerente; Xerewyana; Xetá; Xikrin Mebengôkre; Xipaya; Xokleng; Xokó; Xowyana; Xukuru; Xukuru-Kariri; Yaminawá; Yawalapiti; Yawanawá; Ye'kwana; Yudja; Yuhupdeh; Zo'é; Zoró; Zuruahã"],
 ["CL","GEN","Lickanantay (Atacameño); Quechua; Colla; Chango; Rapa Nui"],
 ["CO","CO","Pasto:163873; Emberá Chamí:77714; Emberá:56504; Sikuani:52361; Pijao:51635; Emberá Katío:48117; Awá:44516; Mokaná:37099; Yanacona:34897; Arhuaco:34711; Misak:21713; Inga:19561; Wiwa:18202; Coconuco:18135; Kankuamo:16986; Wounan:14825; Piapoco:14661; Witoto:14142; Cubeo:14074; Muruí:12029; Baniwa:11946; U'wa:10649; Puinave:8984; Totoró:8916; Kamëntsá:7521; Quillacinga:7333; Eperara Siapidara:7047; Sáliva:4783; Emberá Dobidá:4233; Tukano:4075; Kizgó:3974; Quechua:3688; Desano:3641; Yukpa:3610; Wanano:3312; Ambaló:3278; Coreguaje:3257; Barí:3018; Guayabero:2960; Siona:2599; Polindara:2499; Amorúa:2211; Muinane:2113; Makuna:1962; Kofán:1816; Macahuán:1764; Ette Ennaka:1701; Siriano:1658; Yukuna:1582; Tuyuca:1467; Piaroa:1127; Piratapuyo:1106; Tatuyo:1091; Bora:1047; Carapaná:1040; Bará:1004; Tanimuka:991; Yagua:984; Achagua:980; Yurutí:969; Barasana:905; Cuiba:895; Andoke:820; Kawiyarí:809; Miraña:759; Nukak:744; Matapí:618; Dujos:611; Yeral:565; Karijona:525; Masiguare:522; Hitnu:513; Ocaína:412; Wipiwi:299; Letuama:285; Nonuya:258; Andaki:248; Tariano:210; Guane:200; Pisamira:196; Baniva:187; Nutabe:178; Kakua:147; Tanigua:145; Yamalero:142; Yaruro:136; Betoye:127; Taiwano:123; Yauna:105; Mapayerri:104; Calima:102; Quimbaya:94; Tsiripu:75; Guariquema:62; Panche:55; Makú:50; Tayrona:43; Jupda:33; Je'eruriwa:29; Makaguaje:24; Chiricoa:19; Yarí:14; Guanaca:14; Chitarero:10; Yuri-Carabayo"],
 ["EC","GEN","Kichwa; Achuar; Shiwiar; Andwa; Sapara; Siona; Siekopai (Secoya); Cofán; Awá; Chachi; Épera; Tsáchila"],
 ["FR-GF","GEN","Kali'na; Lokono; Pahikweneh (Palikur); Wayana; Wayampi; Teko"],
 ["GY","GEN","Lokono; Kali'na; Warao; Akawaio; Arekuna; Patamona; Wapishana; Wai Wai"],
 ["PE","PE","Achuar; Amahuaca; Bora; Candoshi; Cashibo; Chanka; Cholones; Cocamilla; Ese Ejja; Harakmbut; Jibito; Kaxinawá; Kulina; Machiguenga; Machinere; Maina; Mashco-Piro; Matsés; Muinane; Ocaína; Q'ero; Southern Pastaza Quechua; Kichwa-Lamista; Secoya; Shapra; Tukano; Urarina; Uru; Huanca; Witoto; Yagua; Yaminawá; Yanesha'; Yine; Wampis (Huambisa); Shawi; Cocama; Shuar"],
 ["PY","GEN","Aché; Mbyá Guaraní; Paĩ Tavyterã; Guaraní Ñandeva; Guaraní Occidental; Enlhet; Enxet; Sanapaná; Angaité; Guaná; Toba Maskoy; Nivaclé; Maká; Manjui; Ayoreo; Yshyr (Chamacoco); Tomárãho"],
 ["SR","GEN","Kali'na; Lokono; Tiriyó (Trio); Wayana"],
 ["UY","GEN","Charrúa; Guaraní; Guenoa-Minuán"],
 ["VE","VE","Achagua; Añú; Baré; Baniwa; Kurripako; Lokono; Wenaiwika; Warekena; Sanumá; Yanam; Pemón; Makuxi; Kariña; Ye'kwana; Eñepá; Yukpa; Japrería; Akawayo; Yabarana; Mapoyo; Cumanagoto; Chaima; Barí; Wirö; Sáliba; Piaroa; Jivi (Guahibo); Cuiba; Yaruro (Pumé); Sapé; Uruak; Puinave; Hodï"]
]],
[["Ωκεανία","Oceania"],[
 ["AU","WL","Tiwi; Gija; Wik"],["NZ","GEN",""],["PG","WL","Iatmul; Kwoma; Hewa; Huli; Angu; Kaluli; Wopkaimin; Nukumanu; Takuu"],["FJ","WL","iTaukei"],["NC","WL","Kanak; Fagauvea"],["SB","WL","Malaita; Rennell; Tikopia; Vaeakau-Taumako; Anuta"],["VU","WL","Ni-Vanuatu"],["FM","WL","Kapingamarangi; Nukuoro"]
]],
[["Ευρώπη","Europe"],[["NO","WL",""],["SE","WL",""],["FI","WL",""]]],
[["Ασία","Asia"],[
 ["RU","WL","Sámi; Chukchi; Koryaks; Itelmens; Chuvans; Aleuts; Kereks; Evenks; Nanai; Oroch; Udege; Ulch; Negidal; Oroks; Nivkh; Altaians; Chulyms; Dolgans; Khakas; Kumandins; Shors; Soyots; Teleuts; Tofalars; Tuvans; Yakuts; Enets; Nenets; Nganasan; Selkup; Ket; Yukaghir"],
 ["JP","WL","Ryukyuans"],["TW","WL","Amis; Atayal; Bunun; Paiwan; Puyuma; Rukai; Seediq; Tao; Tsou; Thao; Saisiyat; Kavalan; Truku"],
 ["PH","WL","Igorot; Lumad; Mangyan; Bajau"],["MY","WL","Senoi; Semang; Batek; Orang Laut; Dayak; Bajau"],["ID","WL","Dayak; Mentawai; Orang Rimba; Dani; Asmat; Korowai"],
 ["IN","WL","Gond; Irula; Toda; Kota; Kuruba; Naga; Mizo; Karbi; Great Andamanese; Jarawa; Onge; Sentinelese; Nicobarese; Shompen"],["LK","WL","Vedda"],
 ["VN","WL","Sedang; Bahnar; Jarai; Rhade; Raglai"],["TH","WL","Akha; Lahu; Lisu; Karen; Mani"],["MM","WL","Chin; Karen; Akha; Lahu; Lisu"]
]],
[["Αφρική","Africa"],[
 ["KE","WL","Maasai; Samburu; Rendille"],["TZ","WL","Hadza; Sandawe; Iraqw; Maasai"],["ET","WL","Mursi; Hamer; Karo; Suri; Banna; Gumuz"],["CM","WL","Baka; Aka; Gyele; Bedzan"],["CD","WL","Twa; Mbuti"],["CG","WL","Aka; Baka"],["CF","WL","Aka"],["RW","WL","Twa"],["UG","WL","Twa; Nsua"],["BW","WL","San; Khoekhoe"],["NA","WL","San; Khoekhoe"],["ZA","WL","San; Khoekhoe"],["MA","WL","Riffians; Shilha; Ghomara; Sanhaja"],["DZ","WL","Kabyles; Mozabites; Shawiya; Shenwa"],["TD","WL","Toubou"],["NG","WL","Ogoni"],["SD","WL","Beja; Nuba"]
]]
];
/* Άλλες γραφές για λαούς που έχουν καρτέλα */
const DIR_ALIAS = {"ojibwe":"ojibwe","wyandot":"wendat","nuu-chah-nulth":"nootka","kwakwaka'wakw":"kwakwaka","tohono o'odham":"oodham","taino":"taino","ngabe":"ngabe","guna dule":"guna","mi'kmaq":"mikmaq","iroquois":"iroquois","quechua":"quechua","charrua":"charrua","ashaninka":"ashaninka","cocama":"kokama","guarani":"guarani","toba":"qom","kolla":"kolla","sami":"sami","rapa nui":"rapanui","garifuna":"garifuna","kalinago":"kalinago","nahua":"nahua","makuxi":"makuxi","blackfoot":"blackfoot","k'iche'":"mayaguat"};
/* Αρχηγοί που ελέγχθηκαν σε πηγή: λαός → {θέση στη λίστα: πηγή} */
{
const S={LDR:["Wikipedia, ηγέτες των Ινδιάνικων Πολέμων","Wikipedia, leaders of the Indian Wars","https://en.wikipedia.org/wiki/List_of_Native_American_leaders_of_the_Indian_Wars"],REB:["Wikipedia, εξεγέρσεις στο Μεξικό και την Κεντρική Αμερική","Wikipedia, rebellions in Mexico and Central America","https://en.wikipedia.org/wiki/List_of_indigenous_rebellions_in_Mexico_and_Central_America"],ARW:["Wikipedia, Πόλεμος του Αράουκο","Wikipedia, Arauco War","https://en.wikipedia.org/wiki/Arauco_War"],TAM:["Wikipedia, εξέγερση του Τουπάκ Αμαρού Β΄","Wikipedia, Rebellion of Túpac Amaru II","https://en.wikipedia.org/wiki/Rebellion_of_T%C3%BApac_Amaru_II"],BEO:["Wikipedia, Beothuk","Wikipedia, Beothuk","https://en.wikipedia.org/wiki/Beothuk"],SHK:["Wikipedia, εξέγερση του Σακουσάιν","Wikipedia, Shakushain's revolt","https://en.wikipedia.org/wiki/Shakushain%27s_revolt"],KAY:["Wikipedia, Kayano Shigeru","Wikipedia, Kayano Shigeru","https://en.wikipedia.org/wiki/Kayano_Shigeru"],QUA:["Encyclopedia of Oklahoma History and Culture","Encyclopedia of Oklahoma History and Culture","https://www.okhistory.org/publications/enc.php?entry=PA014"],MAB:["AIATSIS, Eddie Koiki Mabo","AIATSIS, Eddie Koiki Mabo","https://aiatsis.gov.au/explore/articles/eddie-koiki-mabo"],CAC:["UNEP, Berta Cáceres","UNEP, Berta Cáceres","https://leap.unep.org/en/node/45"],VEN:["Wikipedia, ιθαγενείς λαοί της Βενεζουέλας","Wikipedia, Indigenous peoples in Venezuela","https://en.wikipedia.org/wiki/Indigenous_peoples_in_Venezuela"]};
for(const k in S){SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const add=(id,o)=>Object.assign(CHECKED[id]??={},o);
add("pueblo",{1680:"REB"});add("tseltal",{1712:"REB",1994:"REB"});add("chumash",{1824:"REB"});add("yucatec",{1847:"REB"});add("yaqui",{1533:"REB"});add("mapuche",{1553:"ARW"});add("quechua",{1780:"TAM"});add("aymara",{1781:"TAM"});add("beothuk",{1829:"BEO"});add("ainu",{1669:"SHK"});add("comanche",{1875:"QUA"});add("torres",{1992:"MAB"});add("lenca",{2016:"CAC"});
}
const CHECKED_H = {shawnee:{0:"LDR"},apache:{0:"LDR",1:"LDR"},sioux:{0:"LDR",1:"LDR",2:"LDR"},comanche:{0:"QUA"},nezperce:{0:"LDR"},seminole:{0:"LDR",1:"LDR"},sauk:{0:"LDR"},cheyenne:{0:"LDR"},iroquois:{1:"LDR"},powhatan:{1:"LDR"},lenape:{0:"LDR"},paiute:{0:"LDR"},wampanoag:{1:"LDR"},cherokee:{0:"TOT"},oodham:{0:"REB"},mapuche:{0:"ARW",1:"ARW"},quechua:{2:"TAM"},aymara:{0:"TAM"},beothuk:{0:"BEO"},ainu:{0:"SHK",1:"KAY"},torres:{0:"MAB"},lenca:{1:"CAC"},kalinago:{0:"KAL"},shipibo:{0:"SHI"},ashaninka:{0:"JSA"},moriori:{1:"MOR"}};
/* Δεύτερος γύρος ελέγχου */
{const S={"LWK":["Wikipedia, Μακρά Πορεία των Ναβάχο","Wikipedia, Long Walk of the Navajo","https://en.wikipedia.org/wiki/Long_Walk_of_the_Navajo"],
"CHR":["The Latin Library, χρονολόγιο των Ινδιάνων","The Latin Library, North American Indian Timeline","https://www.thelatinlibrary.com/imperialism/notes/nativeamericanchron.html"],
"AIW":["Wikipedia, Ινδιάνικοι Πόλεμοι","Wikipedia, American Indian Wars","https://en.wikipedia.org/wiki/American_Indian_Wars"],
"EPI":["Wikipedia, επιδημίες στους ιθαγενείς της Αμερικής","Wikipedia, Native American disease and epidemics","https://en.wikipedia.org/wiki/Native_American_disease_and_epidemics"],
"HIS":["History.com, χρονολόγιο των Ινδιάνων","History.com, Native American History Timeline","https://www.history.com/articles/native-american-timeline"],
"LEN":["Native American Heritage Programs","Native American Heritage Programs","https://lenapeprograms.info/this-day-in-native-history/september/"],
"BBW":["Wikipedia, Big Bear","Wikipedia, Big Bear","https://en.wikipedia.org/wiki/Big_Bear"],
"NAL":["Wikipedia, γνωστοί Ινδιάνοι των ΗΠΑ","Wikipedia, Native Americans of the United States","https://en.wikipedia.org/wiki/List_of_Native_Americans_of_the_United_States"],
"YAL":["Yale-New Haven Teachers Institute","Yale-New Haven Teachers Institute","https://teachersinstitute.yale.edu/curriculum/units/2019/2/19.02.03/10"],
"INC":["Wikipedia, Αυτοκρατορία των Ίνκα","Wikipedia, Inca Empire","https://en.wikipedia.org/wiki/Inca_Empire"],
"WHE":["World History Encyclopedia, η πτώση των Ίνκα","World History Encyclopedia, Fall of the Inca Empire","https://www.worldhistory.org/article/915/pizarro--the-fall-of-the-inca-empire/"],
"JOE":["Wikipedia, Joenia Wapichana","Wikipedia, Joenia Wapichana","https://en.wikipedia.org/wiki/Joenia_Wapichana"],
"DAV":["Wikipedia, Davi Kopenawa","Wikipedia, Davi Kopenawa","https://en.wikipedia.org/wiki/Davi_Kopenawa_Yanomami"],
"ENS":["Ensinar História, ιθαγενείς ηγέτες","Ensinar História, Indigenous leaders","https://ensinarhistoria.com.br/liderancas-indigenas-que-estao-reescrevendo-a-historia-de-seus-povos/"],
"IFT":["IFTO Βραζιλίας, ιθαγενείς προσωπικότητες","IFTO Brazil, Indigenous figures","https://portal.ifto.edu.br/noticias/personalidades-indigenas-que-voce-precisa-conhecer/personalidades-indigenas-que-voce-precisa-conhecer-2-2-_compressed-1.pdf"],
"BTH":["Αυστραλιανή Επιτροπή Ανθρωπίνων Δικαιωμάτων","Australian Human Rights Commission","https://www.bth.humanrights.gov.au/node/131"],
"RCA":["Reconciliation Australia, χρονολόγιο","Reconciliation Australia, timeline","https://www.reconciliation.org.au/?p=9358"],
"RVI":["Reconciliation Victoria, χρονολόγιο","Reconciliation Victoria, timeline","https://www.reconciliationvic.org.au/reconciliation2/reconciliation-timeline"],
"CEN":["Centrecare, χρονολόγιο","Centrecare, timeline","https://centrecare.com.au/assets/uploads/news/Timeline-for-Trauma-and-Healing-poster-1.pdf"],
"IEU":["IEU, ημερομηνίες των Πρώτων Εθνών","IEU, First Nations dates","https://publications.ieu.asn.au/newsmonth-241/features2/first-nations-culturally-and-historically-important-dates/"],
"NLA":["Εθνική Βιβλιοθήκη της Αυστραλίας","National Library of Australia","https://www.nla.gov.au/digital-classroom/year-10/the-1967-referendum/timeline"],
"AUL":["Wikipedia, ιστορικές μορφές της Αυστραλίας","Wikipedia, Indigenous Australian historical figures","https://en.wikipedia.org/wiki/List_of_Indigenous_Australian_historical_figures"],
"HWK":["Wikipedia, Βασίλειο της Χαβάης","Wikipedia, Hawaiian Kingdom","https://en.wikipedia.org/wiki/Hawaiian_Kingdom"],
"HWM":["Wikipedia, μονάρχες της Χαβάης","Wikipedia, List of Hawaiian monarchs","https://en.wikipedia.org/wiki/List_of_Hawaiian_monarchs"],
"SMA":["Wikipedia, Συνέλευση των Σάμι 1917","Wikipedia, Sámi Assembly of 1917","https://en.wikipedia.org/wiki/S%C3%A1mi_Assembly_of_1917"],
"GIP":["Wikipedia, γενοκτονία ιθαγενών λαών","Wikipedia, Genocide of indigenous peoples","https://en.wikipedia.org/wiki/Genocide_of_indigenous_peoples"],
"NAP":["Partnership With Native Americans","Partnership With Native Americans","https://nativepartnership.org/noteworthy-natives/"],
"LOA":["Legends of America, ιθαγενείς μορφές","Legends of America, Notable Native Americans","https://www.legendsofamerica.com/native-american-people/"],
"CAE":["The Canadian Encyclopedia, Crowfoot","The Canadian Encyclopedia, Crowfoot","https://thecanadianencyclopedia.ca/en/article/crowfoot"],
"CAP":["The Canadian Encyclopedia, Poundmaker","The Canadian Encyclopedia, Poundmaker","https://thecanadianencyclopedia.ca/en/article/poundmaker"],
"WAH":["Wikipedia, Powhatan","Wikipedia, Powhatan","https://en.wikipedia.org/wiki/Wahunsenacawh"],
"MAS":["Wikipedia, Massasoit","Wikipedia, Massasoit","https://en.wikipedia.org/wiki/Massasoit"],
"LLF":["LatinoLife, ιθαγενείς ήρωες","LatinoLife, Indigenous heroes","https://latinolife.co.uk/articles/indigenous-heroes-and-heroines-colonial-latin-america"]};
for(const k in S){SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"navajo":{"1864":"LWK","1868":"LWK"},"sioux":{"1868":"CHR","1876":"AIW"},"apache":{"1886":"AIW"},"cheyenne":{"1878":"CHR"},"blackfoot":{"1837":"CHR"},"mandan":{"1837":"EPI"},"kiowa":{"1867":"CHR"},"zuni":{"1540":"CHR"},"paiute":{"1889":"CHR"},"nezperce":{"1877":"AIW"},"shawnee":{"1811":"AIW","1813":"LDR"},"wendat":{"1639":"EPI"},"lenape":{"1737":"LEN","1778":"HIS"},"powhatan":{"1607":"CHR"},"wampanoag":{"1616":"EPI","1675":"AIW"},"cree":{"1885":"BBW"},"tlingit":{"1804":"AIW","1945":"NAL"},"creek":{"1814":"HIS"},"seminole":{"1835":"CHR"},"hopi":{"1680":"REB"},"nahua":{"1545":"EPI"},"taino":{"1492":"YAL","1518":"EPI"},"quechua":{"1532":"WHE","1572":"WHE"},"xavante":{"1982":"JOE"},"makuxi":{"2009":"JOE"},"yanomami":{"1992":"DAV","1993":"ENS"},"australia":{"1788":"BTH","1967":"RCA","2008":"RVI"},"eora":{"1789":"CEN"},"yolngu":{"1963":"RCA"},"anangu":{"1985":"RVI"},"warlpiri":{"1928":"IEU"},"arrernte":{"1965":"NLA"},"palawa":{"1876":"AUL"},"hawaii":{"1893":"HWK","1898":"HWK"},"sami":{"1917":"SMA"},"ainu":{"1869":"GIP"}},
L={"navajo":{"0":"NAP","1":"LOA"},"cheyenne":{"1":"LOA"},"crow":{"0":"NAP"},"blackfoot":{"0":"CAE"},"arapaho":{"1":"LOA"},"kiowa":{"0":"LOA"},"omaha":{"0":"LOA","1":"LOA"},"ute":{"0":"LOA"},"paiute":{"1":"LOA"},"shoshone":{"0":"NAP"},"powhatan":{"0":"WAH"},"wampanoag":{"0":"MAS"},"cree":{"0":"BBW","1":"CAP"},"hawaii":{"0":"HWM","1":"HWM"},"sami":{"0":"SMA"},"quechua":{"0":"INC","1":"INC"},"nahua":{"1":"LLF"},"taino":{"1":"LLF"},"yanomami":{"0":"DAV"},"kayapo":{"0":"ENS"},"guajajara":{"0":"IFT"},"palawa":{"0":"AUL","1":"AUL"},"eora":{"0":"AUL","1":"AUL"},"wiradjuri":{"0":"AUL"},"noongar":{"0":"AUL"},"wurundjeri":{"0":"AUL"},"arrernte":{"0":"AUL"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Τρίτος γύρος ελέγχου */
{const S={"ISH":["Wikipedia, Ishi","Wikipedia, Ishi","https://en.wikipedia.org/wiki/Ishi"],
"CHT2":["Oxford/MSU, Joseph Chatoyer","Oxford/MSU, Joseph Chatoyer","https://projects.kora.matrix.msu.edu/files/16-23-106157/Joseph_Chatoyer_DCALAB.pdf"],
"CEX":["Wikipedia, εκδίωξη των Καλινάγκο από τη Μαρτινίκα","Wikipedia, Carib expulsion from Martinique","https://en.wikipedia.org/wiki/Carib_Expulsion"],
"EBS":["EBSCO, εξεγέρσεις στις Δυτικές Ινδίες","EBSCO, West Indian uprisings","https://ebsco.com/research-starters/history/west-indian-uprisings"],
"GUA":["The Guardian, αναγνώριση των Σελκνάμ","The Guardian, Selk'nam recognition","https://www.pressreader.com/usa/the-guardian-usa/20231004/281986087195329"],
"KIN":["Christine Kindberg, Human Zoos","Christine Kindberg, Human Zoos","https://christinekindberg.substack.com/p/human-zoos"],
"TEC":["Wikipedia, Tecun Uman","Wikipedia, Tecun Uman","https://en.wikipedia.org/wiki/Tecun_Uman"],
"MEN":["Μουσείο Sam Noble, ιστορία των Μάγια","Sam Noble Museum, Maya history","https://samnoblemuseum.ou.edu/collections-and-research/ethnology/mayan-textiles/mayan-textiles-background/mayan-history"],
"CAN":["Wikipedia, Jacinto Canek","Wikipedia, Jacinto Canek","https://en.wikipedia.org/wiki/Jacinto_Canek"],
"LAM":["Anuario Colombiano, Quintín Lame","Anuario Colombiano, Quintín Lame","https://dialnet.unirioja.es/descarga/articulo/9009151.pdf"],
"TCO":["Wikipedia, χρονολόγιο της Κολομβίας","Wikipedia, Timeline of Colombian history","https://en.wikipedia.org/wiki/Timeline_of_Colombian_history"],
"OPA":["Wikipedia, Operation Auca","Wikipedia, Operation Auca","https://en.wikipedia.org/wiki/Operation_Auca"],
"NEN":["Goldman Prize, Nemonte Nenquimo","Goldman Prize, Nemonte Nenquimo","https://www.goldmanprize.org/recipient/nemonte-nenquimo/"],
"NEW":["Wikipedia, Nemonte Nenquimo","Wikipedia, Nemonte Nenquimo","https://en.wikipedia.org/wiki/Nemonte_Nenquimo"],
"SEP":["Brasil de Fato, Sepé Tiaraju","Brasil de Fato, Sepé Tiaraju","https://www.brasildefato.com.br/2024/02/07/sepe-tiaraju-um-heroi-que-ainda-conduz-seu-povo/"],
"CPC":["ANPUH, η σφαγή του Καπασέτε","ANPUH, the Capacete massacre","https://anpuh.org.br/uploads/anais-simposios/pdf/2024-09/1726736400_e2481873682f04db73028d856e5ec6d9.pdf"],
"OUT":["Outras Palavras / DW, σφαγές ιθαγενών","Outras Palavras / DW, Indigenous massacres","https://outraspalavras.net/outrasmidias/cinco-massacres-indigenas-que-nao-abalaram-o-brasil/"],
"NAPL":["Κυβέρνηση Αργεντινής, απόφαση Ναπαλπί","Government of Argentina, Napalpí ruling","https://www.argentina.gob.ar/node/372346"],
"LHA":["Rebelión, η απόφαση για τους Γουιτσί","Rebelión, the Wichí ruling","https://rebelion.org/chaco-argentino-indigenas-y-criollos-pelean-por-un-ambiente-que-les-permita-vivir-mejor/"],
"SAL":["Claves, Πανεπιστήμιο της Δημοκρατίας, Σαλσιπουέδες","Claves, Universidad de la República, Salsipuedes","https://ojs.fhce.edu.uy/index.php/claves/article/view/2393/3367"],
"YAQ":["Wikipedia, Πόλεμοι των Γιάκι","Wikipedia, Yaqui Wars","https://en.wikipedia.org/wiki/Yaqui_Wars"],
"INA":["INAH, Diario de Campo","INAH, Diario de Campo","https://revistas.inah.gob.mx/index.php/diariodecampo/article/download/7426/8267/13709"],
"SBR":["Wikipedia, εξέγερση του Σαν Μπλας","Wikipedia, San Blas Rebellion","https://en.wikipedia.org/wiki/San_Blas_Rebellion"],
"CAR":["Cultural Survival, Silvia Carrera","Cultural Survival, Silvia Carrera","https://www.culturalsurvival.org/node/10517"],
"NZW":["Wikipedia, Πόλεμοι της Νέας Ζηλανδίας","Wikipedia, New Zealand Wars","https://en.wikipedia.org/wiki/New_Zealand_Wars"],
"NZH":["NZHistory, ηγέτες των Μαορί","NZHistory, Māori leaders","https://nzhistory.govt.nz/taxonomy/term/1691?page=1"],
"HON":["Wikipedia, Hongi Hika","Wikipedia, Hongi Hika","https://en.wikipedia.org/wiki/Hongi_Hika"],
"HEK":["Wikipedia, Hōne Heke","Wikipedia, Hōne Heke","https://en.wikipedia.org/wiki/Hone_Heke"],
"CBU":["Πανεπιστήμιο Cape Breton, χρονολόγιο Μίκμακ","Cape Breton University, Mi'kmaw timeline","https://cbu.ca/indigenous-initiatives/lnu-resource-centre/miscellany/mikmaw-timeline"],
"GLN":["Global News, χρονολόγιο των Πρώτων Εθνών","Global News, First Nations timeline","https://globalnews.ca/news/202768/a-timeline-of-some-key-dates-for-canadas-dealings-with-first-nations"],
"GEO":["New Georgia Encyclopedia, McGillivray","New Georgia Encyclopedia, McGillivray","https://www.georgiaencyclopedia.org/articles/history-archaeology/alexander-mcgillivray-ca-1750-1793/"],
"OPO":["Wikipedia, Opothleyahola","Wikipedia, Opothleyahola","https://en.wikipedia.org/wiki/Opothleyahola"],
"NPP":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Pushmataha","US National Park Service, Pushmataha","https://www.nps.gov/people/pushmataha.htm"],
"CTV":["Chickasaw.tv, ιστορικές μορφές","Chickasaw.tv, historic figures","https://www.chickasaw.tv/lists/historic-figures-by-name"],
"PLA":["Wikipedia, Placido","Wikipedia, Placido","https://en.wikipedia.org/wiki/Chief_Placido"],
"STX":["Μουσείο Bullock του Τέξας","Bullock Texas State History Museum","https://thestoryoftexas.com/discover/campfire-stories/american-indians"],
"TOD":["Wikipedia, Μονοπάτι του Θανάτου των Ποταουατόμι","Wikipedia, Potawatomi Trail of Death","https://en.wikipedia.org/wiki/Potawatomi_Trail_of_Death"],
"ING":["Πολιτεία της Ιντιάνα, ιθαγενείς","State of Indiana, Native Americans","https://www.in.gov/usa250/files/Native-Americans-in-Indiana-11-Sept-2023.pdf"],
"BEM":["Bemidji State University, χρονολόγιο Ανισινάμπε","Bemidji State University, Anishinaabe timeline","https://www.bemidjistate.edu/airc/resources/anishinaabe-timeline/"],
"MNO":["MNopedia, American Indian Movement","MNopedia, American Indian Movement","https://mnopedia.org/node/5908"],
"LGC":["Legacy.com, Wilma Mankiller","Legacy.com, Wilma Mankiller","https://www.legacy.com/news/culture-and-history/famous-native-americans"],
"HAI":["Wikipedia, Haida Gwaii","Wikipedia, Haida Gwaii","https://en.wikipedia.org/wiki/Haida_Gwaii"],
"HAP":["Wikipedia, Χάιντα","Wikipedia, Haida people","https://en.wikipedia.org/wiki/Haida_people"],
"KWK":["The Canadian Encyclopedia, Kwakiutl","The Canadian Encyclopedia, Kwakiutl","https://thecanadianencyclopedia.ca/en/article/kwakiutl"],
"MQN":["The Canadian Encyclopedia, Maquinna","The Canadian Encyclopedia, Maquinna","https://thecanadianencyclopedia.ca/en/article/maquinna"],
"TNO":["The Canadian Encyclopedia, Βορειοδυτική Ακτή","The Canadian Encyclopedia, Northwest Coast","https://thecanadianencyclopedia.ca/en/article/northwest-coast"],
"OAX":["Travel to Oaxaca, Benito Juárez","Travel to Oaxaca, Benito Juárez","https://traveltooaxaca.com/famous-people-from-oaxaca-mexico/"],
"JUR":["Os Brasis e suas Memórias, Mário Juruna","Os Brasis e suas Memórias, Mário Juruna","https://osbrasisesuasmemorias.com.br/wp-content/uploads/2026/06/MARIO-JURUNA_-A-MEMORIA-DE-UM-XAVANTE-PRESENTE.pdf"],
"RAP":["Museo Precolombino, Ράπα Νούι","Museo Precolombino, Rapa Nui","https://precolombino.cl/wp/?p=3016"],
"MRG":["Minority Rights Group, Ράπα Νούι","Minority Rights Group, Rapa Nui","https://minorityrights.org/communities/rapanui/"],
"CSA":["Cultural Survival, χρονολόγιο","Cultural Survival, timeline","https://www.culturalsurvival.org/node/13392"],
"DES":["UNAM, η εκστρατεία του 1879","UNAM, the 1879 campaign","https://ru.dgb.unam.mx/bitstream/20.500.14330/TES01000821059/3/0821059.pdf"],
"MCH":["Memoria Chilena, κατοχή της Αραουκανίας","Memoria Chilena, occupation of Araucanía","https://www.memoriachilena.gob.cl/602/w3-article-3630.html?lang=es"]};
for(const k in S){if(SOURCES[k])throw Error('dup '+k);SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"garifuna":{"1797":"CHT2"},"kalinago":{"1660":"CEX"},"taino":{"1503":"EBS"},"selknam":{"2023":"GUA"},"kawesqar":{"1881":"KIN"},"mayaguat":{"1524":"TEC"},"nasa":{"1971":"LAM"},"muisca":{"1537":"TCO"},"waorani":{"1956":"OPA","2019":"NEN"},"guarani":{"1756":"SEP"},"tikuna":{"1988":"CPC"},"qom":{"1924":"NAPL"},"wichi":{"2020":"LHA"},"charrua":{"1831":"SAL"},"guna":{"1925":"SBR"},"maori":{"1845":"NZW","1975":"NZH"},"mikmaq":{"1752":"CBU"},"inuit":{"1999":"GLN"},"karankawa":{"1528":"STX","1858":"STX"},"potawatomi":{"1838":"TOD"},"ojibwe":{"1850":"BEM","1968":"MNO"},"yahi":{"1911":"ISH"},"haida":{"1862":"HAP","2010":"HAI"},"kwakwaka":{"1921":"KWK"},"nootka":{"1778":"TNO"},"rapanui":{"1888":"MRG"},"ainu":{"2019":"CSA"},"tehuelche":{"1879":"DES"},"mapuche":{"1883":"MCH"}},
L={"garifuna":{"0":"CHT2"},"mayaguat":{"0":"TEC","1":"MEN"},"yucatec":{"1":"CAN"},"nasa":{"0":"TCO","1":"LAM"},"muisca":{"0":"TCO"},"waorani":{"0":"NEW"},"guarani":{"0":"SEP"},"juma":{"0":"OUT"},"yaqui":{"0":"YAQ","1":"INA"},"guna":{"0":"SBR"},"ngabe":{"1":"CAR"},"maori":{"0":"HON","1":"HEK","2":"NZH"},"mikmaq":{"0":"CBU"},"creek":{"0":"GEO","1":"OPO"},"choctaw":{"0":"NPP"},"chickasaw":{"0":"CTV"},"tonkawa":{"0":"PLA"},"potawatomi":{"0":"ING"},"yahi":{"0":"ISH"},"cherokee":{"1":"LGC"},"kwakwaka":{"0":"KWK"},"nootka":{"0":"MQN"},"zapotec":{"1":"OAX"},"xavante":{"0":"JUR"},"rapanui":{"0":"RAP"},"tlingit":{"1":"NAL"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Τέταρτος γύρος ελέγχου */
{const S={"MOH":["Wikipedia, ο Άνδρας της Τρύπας","Wikipedia, Man of the Hole","https://en.wikipedia.org/wiki/Man_of_the_Hole"],
"IRQ":["Wikipedia, Ιροκουά","Wikipedia, Iroquois","https://en.wikipedia.org/wiki/Iroquois"],
"JGU":["Wikipedia, ιεραποστολές των Ιησουιτών στους Γκουαρανί","Wikipedia, Jesuit missions among the Guaraní","https://en.wikipedia.org/wiki/Jesuit_missions_among_the_Guaran%C3%AD"],
"SRI":["Wikipedia, Σέρι","Wikipedia, Seri people","https://en.wikipedia.org/wiki/Seri_people"],
"CHW":["Wikipedia, Τσαρούα","Wikipedia, Charrúa","https://en.wikipedia.org/wiki/Charr%C3%BAa"],
"YAH":["Wikipedia, Γιαγκάν","Wikipedia, Yahgan people","https://en.wikipedia.org/wiki/Yahgan_people"],
"MIS":["Wikipedia, Μίσκιτο","Wikipedia, Miskito people","https://en.wikipedia.org/wiki/Miskito_people"],
"TLI":["Wikipedia, Τλίτσο","Wikipedia, Tłı̨chǫ","https://en.wikipedia.org/wiki/T%C5%82%C4%B1%CC%A8ch%C7%AB"],
"KRN":["Wikipedia, Κάουρνα","Wikipedia, Kaurna","https://en.wikipedia.org/wiki/Kaurna"],
"AZT":["Wikipedia, κατάκτηση των Αζτέκων","Wikipedia, Spanish conquest of the Aztec Empire","https://en.wikipedia.org/wiki/Spanish_conquest_of_the_Aztec_Empire"],
"AFW":["Wikipedia, πόλεμοι των συνόρων στην Αυστραλία","Wikipedia, Australian frontier wars","https://en.wikipedia.org/wiki/Australian_frontier_wars"],
"JUM":["Instituto Socioambiental, Ζούμα","Instituto Socioambiental, Juma","https://pib.socioambiental.org/en/Povo:Juma"],
"AKU":["Instituto Socioambiental, Ακουντσού","Instituto Socioambiental, Akuntsu","https://pib.socioambiental.org/en/Povo:Akuntsu"],
"TUP":["Wikipedia, Τουπινάμπα","Wikipedia, Tupinambá people","https://en.wikipedia.org/wiki/Tupinamb%C3%A1_people"],
"WAO":["Wikipedia, Γουαοράνι","Wikipedia, Waorani people","https://en.wikipedia.org/wiki/Waorani_people"],
"GRF":["Wikipedia, Γκαρίφουνα","Wikipedia, Garifuna","https://en.wikipedia.org/wiki/Garifuna"],
"PRV":["Wikipedia, εξέγερση των Πουέμπλο","Wikipedia, Pueblo Revolt","https://en.wikipedia.org/wiki/Pueblo_Revolt"],
"DIA":["Wikipedia, Ντιαγκίτα","Wikipedia, Diaguita","https://en.wikipedia.org/wiki/Diaguita"],
"NHT":["Wikipedia, Νάουατλ","Wikipedia, Nahuatl","https://en.wikipedia.org/wiki/Nahuatl"],
"KRK":["Wikipedia, Καράνκαουα","Wikipedia, Karankawa people","https://en.wikipedia.org/wiki/Karankawa_people"]};
for(const k in S){if(SOURCES[k])throw Error('dup '+k);SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"iroquois":{"1722":"IRQ","1779":"IRQ"},"wendat":{"1649":"IRQ"},"guarani":{"1609":"JGU"},"yagan":{"1830":"YAH"},"miskito":{"1894":"MIS","1987":"MIS"},"tlicho":{"2005":"TLI"},"kaurna":{"1836":"KRN"},"nahua":{"1519":"AZT","1521":"AZT"},"totonac":{"1519":"AZT"},"wiradjuri":{"1824":"AFW"},"palawa":{"1824":"AFW"},"tanaru":{"1996":"MOH","2022":"MOH"},"juma":{"1964":"JUM"},"akuntsu":{"1995":"AKU"},"tupinamba":{"2002":"TUP"},"diaguita":{"2006":"DIA"}},
L={"iroquois":{"0":"IRQ"},"pueblo":{"0":"PRV"},"tlicho":{"0":"TLI","1":"TLI"},"kaurna":{"0":"KRN"},"nahua":{"0":"AZT"},"totonac":{"0":"AZT"},"miskito":{"0":"MIS"},"yagan":{"0":"YAH"},"charrua":{"0":"CHW"},"tanaru":{"0":"MOH"},"akuntsu":{"0":"AKU"},"taino":{"0":"EBS"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Πέμπτος γύρος ελέγχου */
{const S={"KWQ":["Wikipedia, Καουέσκαρ","Wikipedia, Kawésqar","https://en.wikipedia.org/wiki/Kaw%C3%A9sqar"],
"INN":["Wikipedia, Ίνου","Wikipedia, Innu","https://en.wikipedia.org/wiki/Innu"],
"NUU":["Wikipedia, Νου-τσα-νουλθ","Wikipedia, Nuu-chah-nulth","https://en.wikipedia.org/wiki/Nuu-chah-nulth"],
"KWW":["Wikipedia, Κουακουάκα'ουακου","Wikipedia, Kwakwaka'wakw","https://en.wikipedia.org/wiki/Kwakwaka%CA%BCwakw"],
"INU":["Wikipedia, Ινουίτ","Wikipedia, Inuit","https://en.wikipedia.org/wiki/Inuit"],
"MUI":["Wikipedia, Μουίσκα","Wikipedia, Muisca","https://en.wikipedia.org/wiki/Muisca"],
"GUN":["Wikipedia, Γκουντιτζμάρα","Wikipedia, Gunditjmara","https://en.wikipedia.org/wiki/Gunditjmara"],
"WUR":["Wikipedia, Γουρουντζέρι","Wikipedia, Wurundjeri","https://en.wikipedia.org/wiki/Wurundjeri"],
"SUS":["Wikipedia, Σασκουεχάνοκ","Wikipedia, Susquehannock","https://en.wikipedia.org/wiki/Susquehannock"],
"WYA":["Wikipedia, Γουάιαντοτ","Wikipedia, Wyandot people","https://en.wikipedia.org/wiki/Wyandot_people"],
"SHU":["Wikipedia, Σουάρ","Wikipedia, Shuar","https://en.wikipedia.org/wiki/Shuar"],
"YAN":["Wikipedia, Γιάνα","Wikipedia, Yana people","https://en.wikipedia.org/wiki/Yana_people"],
"CHU":["Wikipedia, Τσούμας","Wikipedia, Chumash people","https://en.wikipedia.org/wiki/Chumash_people"],
"CAD":["Wikipedia, Κάντο","Wikipedia, Caddo","https://en.wikipedia.org/wiki/Caddo"],
"OSA":["Wikipedia, Οσέιτζ","Wikipedia, Osage Nation","https://en.wikipedia.org/wiki/Osage_Nation"],
"KOR":["Goldman Prize, Alessandra Korap","Goldman Prize, Alessandra Korap","https://www.goldmanprize.org/recipient/alessandra-korap-munduruku/"]};
for(const k in S){if(SOURCES[k])throw Error('dup '+k);SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"caddo":{"1859":"CAD"},"osage":{"1872":"OSA","1921":"OSA"},"munduruku":{"2023":"KOR"},"chumash":{"1772":"CHU"},"shuar":{"1599":"SHU","1964":"SHU"},"wurundjeri":{"1835":"WUR"},"kwakwaka":{"1885":"KWW"},"innu":{"1603":"INN"}},
L={"gunditjmara":{"0":"GUN"},"wendat":{"0":"WYA"},"munduruku":{"0":"KOR"},"inuit":{"0":"INU"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Πηγές εκτός Wikipedia, παίρνουν τη θέση της όπου βρέθηκαν */
{const S={"GVA":["Global News, χρονολόγιο των Πρώτων Εθνών","Global News, First Nations timeline","https://globalnews.ca/news/202768/a-timeline-of-some-key-dates-for-canadas-dealings-with-first-nations"],
"SUM":["Sumaúma, Raposa Serra do Sol","Sumaúma, Raposa Serra do Sol","https://sumauma.com/en/choquei-parente-o-brasil-tem-uma-ministra-indigena/"],
"APU":["Agência Pública, Mário Juruna","Agência Pública, Mário Juruna","https://apublica.org/2022/04/indigenas-se-articulam-para-formar-bancada-indigena-no-congresso-e-parlamentos-estaduais/"],
"MHN":["Μουσεία Ιστορίας της Νέας Νότιας Ουαλίας","Museums of History NSW","https://mhnsw.au/guides/aboriginal-resources-chronology-significant-events"],
"OHA":["Office of Hawaiian Affairs, χρονολόγιο","Office of Hawaiian Affairs, chronology","https://www.ohadatabook.com/T05-EA-15b.pdf"],
"OHB":["Office of Hawaiian Affairs, κυβερνήσεις","Office of Hawaiian Affairs, government chronology","https://www.ohadatabook.com/T05-EA-11.pdf"],
"JUS":["Justismuseet Νορβηγίας, δικαιώματα των Σάμι","Norwegian Museum of Justice, Sámi rights","https://justismuseet.no/en/samenes-rettigheter/"],
"SNL":["Store norske leksikon, Tekun Umam","Store norske leksikon, Tekun Umam","https://snl.no/Tekun_Umam"],
"TBY":["Κυβέρνηση των Γιάκι του Τέξας, ιστορία","Texas Band of Yaqui Indians, history","https://www.tbyi.gov/history"],
"UPA":["Πανεπιστήμιο του Παναμά, επανάσταση των Ντούλε","University of Panama, Dule revolution","https://revistas.up.ac.pa/index.php/rev_pma_ciencias_sociales/article/download/7097/5381/12037"],
"NZN":["NZHistory, Βόρειος Πόλεμος","NZHistory, Northern War","https://nzhistory.net.nz/keyword/ngapuhi"],
"NZK":["NZHistory, Hōne Heke","NZHistory, Hōne Heke","https://www.nzhistory.govt.nz/taxonomy/term/1691?page=3"],
"TCL":["TheCollector, ηγέτες των Μαορί","TheCollector, Māori leaders","https://www.thecollector.com/maori-leaders-shaped-new-zealand-history/"],
"KSH":["Kansas Historical Society, Trail of Death","Kansas Historical Society, Trail of Death","https://www.kansashistory.gov/kansapedia/potawatomi-trail-of-death/17944"],
"HEA":["Hearst Museum, Μπέρκλεϊ, Ishi","Hearst Museum, Berkeley, Ishi","https://hearstmuseum.berkeley.edu/ishi"],
"NPI":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Ishi","US National Park Service, Ishi","https://home.nps.gov/subjects/islandofthebluedolphins/timeline-1900s.htm"],
"TCH":["TheCollector, λαοί του βορειοδυτικού Καναδά","TheCollector, First Nations of the Northwest","https://www.thecollector.com/first-nations-northwest-canada/"],
"WHM":["World History Encyclopedia, Massasoit","World History Encyclopedia, Massasoit","https://www.worldhistory.org/Massasoit/"],
"BGB":["Dictionary of Canadian Biography, Big Bear","Dictionary of Canadian Biography, Big Bear","https://www.biographi.ca/en/bio/mistahimaskwa_11E.html"]};
for(const k in S){if(SOURCES[k])throw Error('dup '+k);SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"apache":{"1886":"CHR"},"sioux":{"1876":"CHR"},"nezperce":{"1877":"CHR"},"shawnee":{"1811":"CHR"},"wampanoag":{"1675":"CHR"},"cree":{"1885":"GVA"},"makuxi":{"2009":"SUM"},"xavante":{"1982":"APU"},"yanomami":{"1992":"ENS"},"hawaii":{"1893":"OHB"},"sami":{"1917":"JUS"},"mayaguat":{"1524":"SNL"},"guna":{"1925":"UPA"},"maori":{"1845":"NZN"},"potawatomi":{"1838":"KSH"},"yahi":{"1911":"HEA"},"haida":{"2010":"TCH"}},
L={"quechua":{"1":"WHE"},"yanomami":{"0":"ENS"},"arrernte":{"0":"NLA"},"eora":{"1":"MHN"},"hawaii":{"0":"OHA","1":"OHA"},"sami":{"0":"JUS"},"mayaguat":{"0":"SNL"},"waorani":{"0":"NEN"},"yaqui":{"0":"TBY"},"guna":{"0":"UPA"},"maori":{"0":"TCL","1":"NZK"},"yahi":{"0":"NPI"},"wampanoag":{"0":"WHM"},"cree":{"0":"BGB"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Έκτος γύρος: μουσεία, εθνικά αρχεία, πανεπιστήμια, εγκυκλοπαίδειες */
{const S={"N68":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, συνθήκη του 1868","US National Park Service, 1868 treaty","https://www.nps.gov/places/1868-treaty-field-area.htm"],
"NLB":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Λιτλ Μπίγκχορν","US National Park Service, Little Bighorn","https://www.nps.gov/libi/learn/historyculture/battle-story.htm"],
"PRC":["Encyclopedia of the Great Plains, πόλεμοι των Σιού","Encyclopedia of the Great Plains, Sioux Wars","https://plainshumanities.unl.edu/encyclopedia/doc/egp.war.044.html"],
"PSB":["Encyclopedia of the Great Plains, Sitting Bull","Encyclopedia of the Great Plains, Sitting Bull","https://plainshumanities.unl.edu/encyclopedia/doc/egp.na.109.html"],
"PCH":["Encyclopedia of the Great Plains, Crazy Horse","Encyclopedia of the Great Plains, Crazy Horse","https://plainshumanities.unl.edu/encyclopedia/doc/egp.war.014.html"],
"PWK":["Encyclopedia of the Great Plains, Wounded Knee","Encyclopedia of the Great Plains, Wounded Knee","https://plainshumanities.unl.edu/encyclopedia/doc/egp.war.056.html"],
"PGD":["Encyclopedia of the Great Plains, Ghost Dance","Encyclopedia of the Great Plains, Ghost Dance","https://plainshumanities.unl.edu/encyclopedia/doc/egp.rel.023.html"],
"PPC":["Encyclopedia of the Great Plains, Plenty Coups","Encyclopedia of the Great Plains, Plenty Coups","https://plainshumanities.unl.edu/encyclopedia/doc/egp.na.087.html"],
"PWY":["Encyclopedia of the Great Plains, Wyoming","Encyclopedia of the Great Plains, Wyoming","https://plainshumanities.unl.edu/encyclopedia/doc/egp.pg.089.html"],
"OGE":["Oklahoma Historical Society, Geronimo","Oklahoma Historical Society, Geronimo","https://www.okhistory.org/publications/enc/entry?entry=GE009"],
"OML":["Oklahoma Historical Society, Medicine Lodge","Oklahoma Historical Society, Medicine Lodge","https://www.okhistory.org/publications/enc/entry?entry=ME005"],
"OCA":["Oklahoma Historical Society, Canadian County","Oklahoma Historical Society, Canadian County","https://www.okhistory.org/publications/enc/entry.php?entry=CA038"],
"OTL":["Oklahoma Historical Society, χρονολόγιο","Oklahoma Historical Society, timeline","https://www.okhistory.org/historycenter/forms/timeline.pdf"],
"ORM":["Oklahoma Historical Society, εκτοπισμοί","Oklahoma Historical Society, removal","https://www.okhistory.org/research/removal"],
"OMK":["Oklahoma Historical Society, ιστορικές πινακίδες","Oklahoma Historical Society, historical markers","https://www.okhistory.org/about/markers"],
"OTK":["Chronicles of Oklahoma, σφαγή των Τόνκαουα","Chronicles of Oklahoma, Tonkawa Massacre","https://gateway.okhistory.org/ark:/67531/metadc2017477/m2/1/high_res_d/2019-v97-n04_COO_Connole.pdf"],
"NSC":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Sand Creek","US National Park Service, Sand Creek","https://www.nps.gov/sand/learn/historyculture/massacre.htm"],
"NBK":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Black Kettle","US National Park Service, Black Kettle","https://www.nps.gov/waba/learn/historyculture/black-kettle.htm"],
"NMR":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, εθνικά μνημεία, σφαγές","US National Park Service, historic landmarks, massacres","https://npgallery.nps.gov/NRHP/GetAsset/NHLS/73000685_text"],
"NHK":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Hawikuh","US National Park Service, Hawikuh","https://www.nps.gov/places/hawikuh-and-zuni-cibola-complex-nm.htm"],
"NSB":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Soldier and Brave","US National Park Service, Soldier and Brave","https://www.nps.gov/parkhistory/online_books/soldier/intro8.htm"],
"NFV":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Fort Vancouver","US National Park Service, Fort Vancouver","https://www.nps.gov/fova/learn/historyculture/warandwestwardmvmt.htm"],
"NTE":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Tecumseh","US National Park Service, Tecumseh","https://www.nps.gov/people/tecumseh.htm"],
"EAT":["Encyclopedia of Alabama, Tecumseh","Encyclopedia of Alabama, Tecumseh","https://encyclopediaofalabama.org/article/tecumseh/"],
"NHB":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Horseshoe Bend","US National Park Service, Horseshoe Bend","https://www.nps.gov/articles/the-battle-of-horseshoe-bend-collision-of-cultures-teaching-with-historic-places.htm"],
"NTC":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, διδασκαλία με πρωτογενείς πηγές","US National Park Service, teaching with primary sources","https://www.nps.gov/subjects/teachingwithhistoricplaces/upload/Teaching-American-Indian-History-with-Primary-Sources-Compliant-1-2_508.pdf"],
"DBR":["Dictionary of Canadian Biography, Joseph Brant","Dictionary of Canadian Biography, Joseph Brant","https://www.biographi.ca/en/bio/thayendanegea_5E.html"],
"DKO":["Dictionary of Canadian Biography, Kondiaronk","Dictionary of Canadian Biography, Kondiaronk","https://www.biographi.ca/en/bio/kondiaronk_2E.html"],
"CHN":["The Canadian Encyclopedia, Haudenosaunee","The Canadian Encyclopedia, Haudenosaunee","https://thecanadianencyclopedia.ca/en/article/iroquois"],
"PHL":["Encyclopedia of Greater Philadelphia, 1681–1753","Encyclopedia of Greater Philadelphia, 1681–1753","https://philadelphiaencyclopedia.org/archive/category/michael-goode/"],
"PHC":["Encyclopedia of Greater Philadelphia, 1754–1789","Encyclopedia of Greater Philadelphia, 1754–1789","https://philadelphiaencyclopedia.org/essays/native-american-pennsylvania-relations-1754-89-2/"],
"EVP":["Encyclopedia Virginia, Powhatan","Encyclopedia Virginia, Powhatan","https://encyclopediavirginia.org/entries/powhatan-d-1618/"],
"EVO":["Encyclopedia Virginia, Opechancanough","Encyclopedia Virginia, Opechancanough","https://encyclopediavirginia.org/entries/opechancanough-d-1646/"],
"LMC":["Βιβλιοθήκη του Κογκρέσου, King Philip’s War","Library of Congress, King Philip’s War","https://www.loc.gov/item/20019027"],
"NKP":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, King Philip’s War","US National Park Service, King Philip’s War","https://www.nps.gov/rowi/learn/historyculture/philipswar.htm"],
"BNL":["Heritage Newfoundland and Labrador, Μπεόθουκ","Heritage Newfoundland and Labrador, Beothuk","https://www.heritage.nf.ca/articles/indigenous/beothuk-disappearance.php"],
"CSH":["The Canadian Encyclopedia, Shawnadithit","The Canadian Encyclopedia, Shawnadithit","https://www.thecanadianencyclopedia.ca/en/article/shawnadithit"],
"NS4":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, μάχη της Σίτκα 1804","US National Park Service, Battle of 1804","https://www.nps.gov/sitk/learn/historyculture/battle1804.htm"],
"NPE":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Elizabeth Peratrovich","US National Park Service, Elizabeth Peratrovich","https://www.nps.gov/articles/000/dena-history-peratrovich.htm"],
"LPE":["Βιβλιοθήκη του Κογκρέσου, Elizabeth Peratrovich","Library of Congress, Elizabeth Peratrovich","https://blogs.loc.gov/law/2021/11/elizabeth-peratrovich-civil-and-voting-rights-activist/"],
"NTT":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Trail of Tears","US National Park Service, Trail of Tears","https://nps.gov/trte/planyourvisit/upload/National-Park-Service-Large-Print-Text-of-Trail-of-Tears-Brochure-508.pdf"],
"NTR":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, εκτοπισμός των Τσερόκι","US National Park Service, relocation of the Cherokee","https://www.nps.gov/articles/the-trail-of-tears-and-the-forced-relocation-of-the-cherokee-nation-teaching-with-historic-places.htm"],
"NOS":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Osceola","US National Park Service, Osceola","https://www.nps.gov/people/osceola.htm"],
"FLS":["Πολιτεία της Φλόριντα, πόλεμοι των Σεμινόλ","Florida Department of State, Seminole Wars","https://dos.fl.gov/florida-facts/florida-history/seminole-history/the-seminole-wars/"],
"WHZ":["World History Encyclopedia, Montezuma","World History Encyclopedia, Montezuma","https://www.worldhistory.org/Montezuma/"],
"WHX":["World History Encyclopedia, χρονολόγιο του Μεξικού","World History Encyclopedia, Mexico timeline","https://www.worldhistory.org/timeline/Mexico/"],
"WHC":["World History Encyclopedia, χρονολόγιο του Κορτές","World History Encyclopedia, Cortés timeline","https://www.worldhistory.org/timeline/Hernan_Cortes/"],
"TSA":["Handbook of Texas, Satanta","Handbook of Texas, Satanta","https://www.tshaonline.org/handbook/entries/satanta"],
"ANV":["Εθνικά Αρχεία ΗΠΑ, συνθήκη των Ναβάχο","US National Archives, Navajo Treaty","https://prologue.blogs.archives.gov/2018/08/01/the-navajo-treaty-travels-to-the-navajo-nation/"],
"ANQ":["Εθνικά Αρχεία ΗΠΑ, Μακρά Πορεία","US National Archives, Long Walk","https://prologue.blogs.archives.gov/2018/11/28/quiet-revelations-at-navajo-nation/"],
"NTI":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Τιμούκουα","US National Park Service, Timucua","https://www.nps.gov/casa/learn/historyculture/timucua.htm"],
"NTX":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, έκθεση για τους Τιμούκουα","US National Park Service, Timucuan exhibit","https://www.nps.gov/places/timucuan-exhibit.htm"],
"NTM":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, ιεραποστολές της Φλόριντα","US National Park Service, Florida missions","https://www.nps.gov/timu/learn/historyculture/missions_fgi.htm"],
"NTW":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Fort Matanzas","US National Park Service, Fort Matanzas","https://www.nps.gov/foma/learn/historyculture/women.htm"],
"FLM":["Μουσείο Φυσικής Ιστορίας της Φλόριντα","Florida Museum of Natural History","https://www.floridamuseum.ufl.edu/wp-content/uploads/sites/41/2021/07/Aucilla-River-Times-Vol-X-No-1-April-1997.pdf"],
"SVY":["Survival International, Γιανομάμι","Survival International, Yanomami","https://www.survivalinternational.org/peoples/yanomami"],
"SVD":["Instituto Socioambiental, Γιανομάμι","Instituto Socioambiental, Yanomami","https://socioambiental.org/en/socio-environmental-news/The-future-and-indigenous-people-in-the-Yanomami-forest-land."],
"BCD":["Βιβλιοθήκη του Κογκρέσου της Χιλής, νόμος 20.117","Library of Congress of Chile, law 20.117","https://www.bcn.cl/historiadelaley/historia-de-la-ley/vista-expandida/5674/"],
"BCS":["Βιβλιοθήκη του Κογκρέσου της Χιλής, νόμος 21.606","Library of Congress of Chile, law 21.606","https://www.bcn.cl/leychile/navegar?idNorma=30620"],
"MLA":["Memoria Chilena, Lautaro","Memoria Chilena, Lautaro","https://www.memoriachilena.gob.cl/602/w3-article-721.html"],
"ABE":["Australian Dictionary of Biography, Bennelong","Australian Dictionary of Biography, Bennelong","https://adb.anu.edu.au/biography/bennelong-1769"],
"ATR":["Australian Dictionary of Biography, Truganini","Australian Dictionary of Biography, Truganini","https://adb.anu.edu.au/biography/trugernanner-truganini-4752"],
"AWI":["Indigenous Australia (ANU), Windradyne","Indigenous Australia (ANU), Windradyne","https://ia.anu.edu.au/biography/windradyne-13251"],
"AYA":["Indigenous Australia (ANU), Yagan","Indigenous Australia (ANU), Yagan","https://ia.anu.edu.au/biography/yagan-2826"],
"ABA":["Indigenous Australia (ANU), William Barak","Indigenous Australia (ANU), William Barak","https://ia.anu.edu.au/biography/barak-william-2930"],
"NMM":["Εθνικό Μουσείο της Αυστραλίας, Mannalargenna","National Museum of Australia, Mannalargenna","https://www.nma.gov.au/learn/encounters-education/community-stories/flinders-island"],
"NMB":["Εθνικό Μουσείο της Αυστραλίας, Bathurst","National Museum of Australia, Bathurst","https://www.nma.gov.au/defining-moments/resources/blue-mountains"],
"NMS":["AIATSIS, Tatz: Genocide in Australia","AIATSIS, Tatz: Genocide in Australia","https://aiatsis.gov.au/sites/default/files/research_pub/tatzc-dp08-genocide-in-australia_3.pdf"],
"NCM":["Πανεπιστήμιο του Newcastle, αποικιακές σφαγές","University of Newcastle, colonial massacres","https://c21ch.newcastle.edu.au/colonialmassacres/timeline.php"]};
for(const k in S){if(SOURCES[k])throw Error('dup '+k);SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"sioux":{"1868":"N68","1876":"NLB","1890":"PWK"},"apache":{"1886":"OGE"},"cheyenne":{"1864":"NSC","1868":"NBK"},"arapaho":{"1864":"NSC"},"blackfoot":{"1870":"NMR"},"kiowa":{"1867":"OML"},"osage":{"1872":"OMK"},"zuni":{"1540":"NHK"},"paiute":{"1889":"PGD"},"nezperce":{"1877":"NSB"},"shoshone":{"1863":"NFV"},"shawnee":{"1811":"EAT","1813":"NTE"},"iroquois":{"1722":"NTC"},"wendat":{"1649":"CHN"},"lenape":{"1737":"PHL"},"powhatan":{"1607":"EVO","1622":"EVO"},"wampanoag":{"1675":"NKP"},"pequot":{"1637":"NTC"},"susquehannock":{"1763":"PHC"},"beothuk":{"1829":"BNL"},"tlingit":{"1804":"NS4","1945":"NPE"},"cherokee":{"1838":"OTL"},"choctaw":{"1830":"ORM"},"chickasaw":{"1837":"OTL"},"creek":{"1836":"NTR","1814":"NHB"},"seminole":{"1835":"FLS"},"caddo":{"1859":"OCA"},"tonkawa":{"1862":"OTK"},"nahua":{"1519":"WHC","1521":"WHX"},"navajo":{"1864":"ANQ","1868":"ANV"},"timucua":{"1656":"NTM","1763":"NTW"},"yanomami":{"1992":"SVD","1993":"SVY"},"diaguita":{"2006":"BCD"},"selknam":{"2023":"BCS"},"mapuche":{"1553":"MLA"},"eora":{"1789":"NMS"},"palawa":{"1876":"ATR"},"wiradjuri":{"1824":"NMB"},"noongar":{"1834":"NCM"}},
L={"sioux":{"0":"PSB","1":"PCH","2":"PRC"},"apache":{"0":"OGE"},"cheyenne":{"0":"NBK"},"crow":{"0":"PPC"},"kiowa":{"0":"TSA"},"paiute":{"0":"PGD"},"nezperce":{"0":"NSB"},"shoshone":{"0":"PWY"},"shawnee":{"0":"NTE"},"iroquois":{"1":"DBR"},"wendat":{"0":"DKO"},"powhatan":{"0":"EVP","1":"EVO"},"wampanoag":{"1":"LMC"},"beothuk":{"0":"CSH"},"tlingit":{"0":"NS4","1":"LPE"},"cherokee":{"0":"NTT"},"creek":{"1":"OMK"},"seminole":{"0":"NOS"},"nahua":{"0":"WHZ","1":"WHX"},"navajo":{"0":"ANV","1":"ANV"},"yanomami":{"0":"SVD"},"mapuche":{"0":"MLA"},"eora":{"0":"ABE"},"palawa":{"0":"NMM","1":"ATR"},"wiradjuri":{"0":"AWI"},"noongar":{"0":"AYA"},"wurundjeri":{"0":"ABA"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Έβδομος γύρος */
{const S={"V_CO":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, Cochise","US National Park Service, Cochise","https://www.nps.gov/chir/learn/historyculture/apache-wars-cochise.htm"],
"V_CH":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, οι Σεγιέν","US National Park Service, the Cheyenne","https://www.nps.gov/libi/learn/historyculture/cheyenne.htm"],
"V_CO2":["Oklahoma Historical Society, φυγή των Σεγιέν","Oklahoma Historical Society, Cheyenne Outbreaks","https://www.okhistory.org/publications/enc/entry?entry=CH029"],
"V_SC":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, χρονολόγιο του Σαντ Κρικ","US National Park Service, Sand Creek timeline","https://www.nps.gov/sand/learn/timeline.htm"],
"V_BA":["Υπηρεσία Εθνικών Πάρκων ΗΠΑ, αντίσταση στον εκτοπισμό","US National Park Service, resistance to removal","https://www.nps.gov/articles/hidden-in-plain-view.htm"],
"V_HW":["Εθνικά Αρχεία ΗΠΑ, προσάρτηση της Χαβάης","US National Archives, annexation of Hawaii","https://www.archives.gov/milestone-documents/joint-resolution-for-annexing-the-hawaiian-islands"],
"V_PB":["The Canadian Encyclopedia, απαγόρευση του πότλατς","The Canadian Encyclopedia, Potlatch Ban","https://www.thecanadianencyclopedia.ca/en/article/potlatch-ban"],
"V_GH":["The Canadian Encyclopedia, Gwaii Haanas","The Canadian Encyclopedia, Gwaii Haanas","https://www.thecanadianencyclopedia.ca/en/article/gwaii-haanas"],
"V_TL":["The Canadian Encyclopedia, Tlicho","The Canadian Encyclopedia, Tlicho","https://thecanadianencyclopedia.ca/index.php/en/article/tlicho-dogrib"],
"V_NT":["The Canadian Encyclopedia, Βορειοδυτικά Εδάφη","The Canadian Encyclopedia, Northwest Territories","https://thecanadianencyclopedia.ca/en/article/northwest-territories"],
"V_CT":["The Canadian Encyclopedia, χρονολόγιο","The Canadian Encyclopedia, timeline","https://www.thecanadianencyclopedia.ca/en/timeline/first-nations"],
"V_PA":["World History Encyclopedia, Πατσακούτι","World History Encyclopedia, Pachacuti","https://www.worldhistory.org/Pachacuti_Inca_Yupanqui/"],
"V_TA":["Βιβλιοθήκη του Κογκρέσου, José Gabriel Túpac Amaru","Library of Congress, José Gabriel Túpac Amaru","https://id.loc.gov/authorities/names/n50053310.html"],
"V_BO":["Βιβλιοθήκη του Κογκρέσου, προφίλ της Βολιβίας","Library of Congress, Bolivia profile","https://tile.loc.gov/storage-services/master/frd/copr/Bolivia.pdf"],
"V_RJ":["Βιβλιοθήκη του Κογκρέσου, οι εξεγέρσεις των Άνδεων","Library of Congress, the Andean rebellions","https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/19/66/80/58/2019668058/2019668058.pdf"],
"V_P0":["INEC Παναμά, απογραφές 1990–2010 (μέσω CEPAL)","INEC Panama, censuses 1990–2010 (via CEPAL)","https://www.cepal.org/sites/default/files/presentations/04_roboan_gonzalez_inec_panama.pdf"],
"V_P3":["INEC Παναμά, απογραφή 2023","INEC Panama, 2023 census","https://www.inec.gob.pa/archivos/Resumen%20ejecutivo_CNPyV%202023.pdf"],
"V_FU":["FUNAI, ανακοίνωση για τον Ταναρού","FUNAI, statement on Tanaru","https://www.gov.br/funai/pt-br/assuntos/noticias/2022-02/nota-de-pesar-indio-tanaru"],
"V_T9":["Instituto Socioambiental, Ταναρού","Instituto Socioambiental, Tanaru","https://acervo.socioambiental.org/acervo/noticias/ultimo-sobrevivente-de-tribo-indio-vive-solitario-ha-22-anos-em-floresta-de"],
"V_JU":["Instituto Socioambiental, Mário Juruna","Instituto Socioambiental, Mário Juruna","https://acervo.socioambiental.org/acervo/noticias/joenia-wapichana-o-nome-da-1a-mulher-indigena-eleita-deputada-federal"],
"V_IV":["Australian Dictionary of Biography, Ivaritji","Australian Dictionary of Biography, Ivaritji","https://adb.anu.edu.au/biography/ivaritji-29705"],
"V_CN":["Aboriginal History (ANU), Coniston","Aboriginal History (ANU), Coniston","https://press-files.anu.edu.au/downloads/press/p73641/pdf/ch0452.pdf"],
"V_BL":["Εθνικό Μουσείο της Αυστραλίας, Μαύρος Πόλεμος","National Museum of Australia, the Black War","https://www.nma.gov.au/defining-moments/resources/the-black-line"],
"V_BM":["Aboriginal History (ANU), συνθήκη του Μπάτμαν","Aboriginal History (ANU), Batman's treaty","https://press-files.anu.edu.au/downloads/press/p71671/pdf/book.pdf"]};
for(const k in S){if(SOURCES[k])throw Error('dup '+k);SOURCES[k]=[S[k][0],S[k][2]];EN_SOURCES[k]=S[k][1]}
const E={"cheyenne":{"1878":"V_CO2"},"sauk":{"1832":"V_BA"},"hawaii":{"1898":"V_HW"},"kwakwaka":{"1885":"V_PB"},"haida":{"1862":"V_GH"},"tlicho":{"2005":"V_TL"},"inuit":{"1999":"V_NT"},"cree":{"1885":"V_CT"},"quechua":{"1780":"V_BO"},"pueblo":{"1680":"ST_EM"},"tanaru":{"1996":"V_T9","2022":"V_FU"},"xavante":{"1982":"V_JU"},"warlpiri":{"1928":"V_CN"},"palawa":{"1824":"V_BL"},"wurundjeri":{"1835":"V_BM"}},
L={"apache":{"1":"V_CO"},"cheyenne":{"1":"V_CH"},"arapaho":{"1":"V_SC"},"sauk":{"0":"V_BA"},"pueblo":{"0":"ST_AP"},"lenape":{"0":"PHL"},"quechua":{"0":"V_PA","2":"V_TA"},"aymara":{"0":"V_RJ"},"tanaru":{"0":"V_FU"},"kaurna":{"0":"V_IV"}};
for(const k in E)CHECKED[k]=Object.assign(CHECKED[k]||{},E[k]);for(const k in L)CHECKED_H[k]=Object.assign(CHECKED_H[k]||{},L[k])}
/* Η Wikipedia δεν μετρά ως έλεγχος: εμφανίζεται με δική της σημείωση */
const isWiki=k=>/wikipedia|wikiwand/i.test((SOURCES[k]||[])[1]||'')||/Wikipedia/.test((SOURCES[k]||[])[0]||''),/* σελίδες, περιοδικά και ειδησεογραφικά χωρίς επιστημονική επιμέλεια: ούτε αυτά παίρνουν ✓ */
SOFT=new Set('KIN CHR LEN LOA NAP LLF OAX LGC TCL TCH CEN IEU ENS OUT GVA GLN APU SUM HIS LHA SEP TBY GUA'.split(' ')),good=k=>!!k&&k!=='LIT'&&!isWiki(k)&&!SOFT.has(k);
