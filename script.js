/* ===== ДАННЫЕ ===== */
const PT = [
  {id:'ice',name:'Бензин',unit:'л/100 км',note:'ДВС на бензине'},
  {id:'diesel',name:'Дизель',unit:'л/100 км',note:'Турбодизели'},
  {id:'hev',name:'Гибрид',unit:'л/100 км',note:'ДВС + электромотор, без розетки'},
  {id:'phev',name:'Плагин-гибрид',unit:'л/100 км',note:'Заряжается от розетки'},
  {id:'bev',name:'Электро',unit:'кВт·ч/100 км',note:'Только электромотор и батарея'},
  {id:'fcev',name:'Водород',unit:'кг/100 км',note:'Топливный элемент и водородный ДВС'},
  {id:'gas',name:'Газ',unit:'м³/100 км',note:'Метан (CNG)'},
  {id:'exotic',name:'Ванкель и экзотика',unit:'л/100 км',note:'Роторные, турбина, ретро'}
];
/* строки: name|cc|hp|nm|kg|cons|price(тыс ₽)  — phev: +|batt|evr — bev/fcev: name|hp|nm|kg|cons|price */
const RAW = {
ice:[
['Рядные 3 цилиндра',['1.0 R3 атмо|999|71|95|78|5.1|220','1.0 R3 турбо|999|100|175|85|5.0|290','1.2 R3 турбо|1199|130|230|92|5.6|340','1.5 R3 турбо|1499|156|258|105|6.3|420','1.6 R3 турбо Sport|1618|268|370|112|8.0|1150']],
['Рядные 4 цилиндра',['1.2 R4 атмо|1198|82|112|90|5.8|230','1.4 R4 атмо|1368|95|127|96|6.2|250','1.4 R4 турбо|1395|150|250|110|6.0|370','1.6 R4 атмо|1598|110|150|105|6.6|280','1.6 R4 турбо|1598|180|265|118|6.9|480','1.8 R4 атмо|1798|140|175|112|7.0|330','1.8 R4 турбо|1798|190|320|125|7.4|520','2.0 R4 атмо|1998|150|200|118|7.6|360','2.0 R4 турбо|1984|245|370|135|8.4|720','2.0 R4 турбо HP|1998|300|400|140|9.1|950','2.0 R4 турбо Sport|1998|350|420|142|9.8|1250','2.3 R4 турбо|2261|280|440|148|9.8|1050','2.5 R4 атмо|2494|180|240|130|8.2|420','2.5 R4 турбо|2480|280|400|150|9.6|1100','2.5 R4 турбо RS|2480|400|480|160|10.8|1900','2.0 R4 VTEC 9000 об/мин|1998|240|220|118|9.6|1500','2.0 R4 турбо Race|1998|420|500|150|11.5|3200','3.0 R4 турбо Race|2998|520|620|175|13.0|5200']],
['Рядные 5 цилиндров',['2.5 R5 атмо|2480|170|230|140|8.8|420','2.5 R5 турбо|2480|340|450|160|10.2|1400','2.5 R5 турбо RS|2480|420|520|165|11.0|2300']],
['Рядные 6 цилиндров',['2.5 R6 атмо|2494|170|226|150|9.0|450','3.0 R6 атмо|2979|231|300|165|9.6|650','3.2 R6 атмо|3246|260|340|172|10.5|800','3.0 R6 турбо|2998|340|500|180|10.3|1500','3.0 R6 би-турбо|2979|326|450|185|10.0|1450','3.0 R6 турбо M|2993|480|600|190|11.8|3100','2.8 VR6 атмо|2792|204|270|165|10.0|600']],
['Оппозитные',['2.0 B4 атмо|1998|150|198|115|7.8|420','2.0 B4 атмо Sport|1998|200|205|118|8.4|1200','2.4 B4 турбо|2387|260|376|135|9.8|1300','2.5 B4 турбо|2457|300|400|140|10.1|1500','3.0 B6 атмо|2981|385|420|170|11.5|3200','4.0 B6 атмо|3996|510|470|180|13.0|6500','3.8 B6 турбо|3745|580|750|200|13.8|8500']],
['V6',['2.5 V6 атмо|2497|180|240|165|9.0|520','3.0 V6 атмо|2995|249|315|170|9.6|700','3.5 V6 атмо|3456|277|345|175|10.0|800','3.0 V6 турбо|2997|450|580|190|11.6|2300','3.0 V6 би-турбо|2992|405|475|195|10.9|2000','3.5 V6 би-турбо|3445|400|550|195|11.2|1700','2.9 V6 би-турбо|2891|510|600|200|12.5|4800','3.8 V6 би-турбо|3799|570|650|215|13.4|5200']],
['V8',['4.0 V8 атмо|3996|420|480|215|13.2|2500','4.0 V8 би-турбо|3996|550|770|220|13.1|4500','4.4 V8 би-турбо|4395|530|750|225|13.0|4300','4.4 V8 би-турбо M|4395|625|750|230|13.8|7000','5.0 V8 атмо|4951|450|540|230|14.2|3200','5.0 V8 нагнетатель|5000|575|700|240|15.0|5600','5.7 V8 Hemi|5654|395|550|235|15.0|2600','6.2 V8 LT1|6162|455|617|240|15.8|3100','6.2 V8 Hellcat|6166|717|881|255|18.0|6000','6.2 V8 Redeye|6166|807|959|255|18.6|7000','7.0 V8 Z06|6998|505|637|210|16.0|7500','6.8 V8 Race|6800|900|900|235|21.0|13000']],
['V10 и V12',['5.0 V10 атмо|4999|507|520|215|15.0|6000','5.2 V10 атмо|5204|610|560|230|15.8|8500','5.2 V12 би-турбо|5204|715|900|290|17.5|9500','6.0 V12 атмо|5935|507|570|270|17.0|8000','6.5 V12 атмо|6498|770|720|280|19.0|18000','6.75 V12 би-турбо|6749|571|850|320|17.8|14000']],
['W-образные',['6.0 W12 би-турбо|5950|635|900|290|18.0|12000','8.0 W16 квадро-турбо|7993|1500|1600|420|26.0|230000']]
],
diesel:[
['Малые дизели',['1.5 R4 дизель|1461|90|220|115|4.0|350','1.6 R4 дизель|1598|116|280|120|4.5|400','2.0 R4 дизель|1968|150|320|135|5.0|520','2.0 R4 дизель мощный|1968|190|400|140|5.4|640']],
['Средние дизели',['2.2 R4 дизель|2143|190|450|155|6.0|700','2.5 R4 дизель|2499|140|343|180|7.5|600','2.8 R4 дизель|2755|204|500|200|8.2|900','3.0 R6 дизель|2993|249|600|220|7.6|1400','3.0 R6 дизель турбо|2993|286|650|225|7.9|1700','3.0 V6 дизель|2967|249|600|215|7.4|1400','3.0 V6 дизель би-турбо|2967|286|620|220|7.8|1600','3.0 V6 дизель Tw|2967|340|700|225|8.0|2000']],
['Большие дизели',['4.2 V8 дизель|4134|421|900|260|10.5|2800','4.5 V8 дизель|4461|235|615|290|11.5|1800','6.7 V8 дизель HD|6690|475|1200|420|16.0|3500']]
],
hev:[
['Атмосферные гибриды',['1.5 HEV Atkinson|1497|116|142|130|4.2|650','1.8 HEV Atkinson|1798|122|142|140|4.0|720','1.8 HEV Plus|1798|140|185|145|4.1|760','2.0 HEV Atkinson|1987|152|190|150|4.5|820','2.0 HEV AWD|1987|180|240|165|4.8|920','2.5 HEV Atkinson|2487|222|221|170|4.8|1100','2.5 HEV AWD|2487|239|270|185|5.1|1200','3.5 V6 HEV|3456|300|350|200|8.4|1900']],
['Турбогибриды',['1.6 R4 турбо HEV|1598|180|265|165|5.0|1000','2.0 R4 турбо HEV|1998|245|400|175|5.8|1600','3.0 V6 би-турбо HEV|2992|550|700|230|8.9|4800','4.0 V8 турбо HEV|3996|680|900|290|9.8|7500']],
['Мягкие гибриды 48 В',['1.0 R3 MHEV 48V|999|110|200|90|4.8|420','1.5 R4 MHEV 48V|1498|150|250|120|5.4|620','2.0 R4 MHEV 48V|1984|190|320|140|6.0|900','3.0 R6 MHEV 48V|2998|367|500|200|8.2|2200']],
['Гибридные суперкары',['3.8 V8 HEV Super|3799|920|900|290|10.5|22000','4.0 V8 HEV Hyper|3996|1000|1100|330|10.2|35000','6.5 V12 HEV Hyper|6498|1000|900|350|14.5|60000']]
],
phev:[
['Компактные PHEV',['1.0 R3 PHEV Mini|999|136|300|130|4.8|1050|9|45','1.5 R3 PHEV|1499|180|320|150|5.5|1200|10|55','1.4 R4 PHEV|1395|218|400|160|6.0|1500|13|60','1.6 R4 PHEV|1598|265|400|165|6.4|1800|14|60']],
['Большие PHEV',['2.0 R4 PHEV|1998|300|450|175|6.8|2400|18|70','2.0 R4 PHEV Sport|1998|400|600|185|7.5|3600|20|65','2.5 R4 PHEV|2487|302|350|190|6.5|2800|18|75','3.0 R6 PHEV|2998|462|650|215|8.8|5000|22|80','3.0 V6 PHEV Sport|2995|553|800|230|9.0|6500|25|60']],
['Суперкары PHEV',['4.0 V8 PHEV|3996|680|900|270|10.5|9000|18|50','3.0 V6 PHEV Hyper|2992|870|1000|300|10.5|15000|20|45','4.0 V8 PHEV Hyper|3996|1000|1100|320|10.8|32000|7.5|20']]
],
bev:[
['Компактные моторы',['EM-35 мини|48|125|45|11.0|180','EM-50|68|160|55|12.0|240','EM-70|95|215|65|12.8|320','EM-90 синхронный|122|250|75|13.5|420','EM-110|150|310|82|14.0|520']],
['Средние моторы',['EM-130 PMSM|177|330|90|14.5|650','EM-150 PMSM|204|350|95|15.0|780','EM-170|231|380|100|15.5|900','EM-190 асинхронный|258|420|105|16.0|1100','EM-210|286|450|110|16.4|1300']],
['Мощные моторы',['EM-250|340|520|120|17.0|1700','EM-300 PMSM|408|600|130|17.6|2300','EM-350|476|700|140|18.2|3000','EM-400|544|800|150|19.0|3900','EM-450|612|900|160|19.8|5000']],
['Спортивные SiC',['EM-500 SiC|680|1000|170|20.5|7000','EM-600 SiC|816|1200|180|21.5|9500','EM-750 SiC|1020|1450|200|23.0|14000','EM-900 Hyper|1224|1700|220|25.0|22000','EM-1100 Hyper|1500|2000|240|27.0|35000']],
['Аксиальные (лёгкие)',['AF-120 axial|163|300|40|12.8|900','AF-200 axial|272|450|50|14.2|1700','AF-350 axial|476|700|60|16.0|3500','AF-500 axial|680|900|70|17.5|7000']]
],
fcev:[
['Топливный элемент',['FC 70 кВт|95|260|230|0.95|4500','FC 100 кВт|136|300|240|0.90|5500','FC 130 кВт|177|350|260|0.95|6500','FC 160 кВт|218|400|280|1.00|7500','FC 200 кВт|272|450|300|1.05|9000','FC 250 кВт|340|520|320|1.10|12000','FC 300 Hyper|408|650|350|1.20|18000','FC 400 Hyper|544|800|380|1.35|27000']],
['Водородный ДВС',['H2 ДВС 1.6 R3 турбо|1618|200|320|115|1.4|1500','H2 ДВС 2.0 R4 турбо|1998|300|420|140|1.7|2200','H2 ДВС 6.0 V8|5998|480|720|240|2.6|5500']]
],
gas:[
['Газовые (метан)',['1.2 R4 CNG|1198|82|112|95|5.5|290','1.4 R4 CNG турбо|1395|110|200|112|5.6|410','1.6 R4 CNG|1598|110|150|108|6.4|340','1.6 R4 CNG турбо|1598|150|250|122|6.3|520','2.0 R4 CNG турбо|1984|200|320|140|7.2|780','2.5 R4 CNG|2494|160|230|135|8.0|520','3.0 V6 CNG|2995|230|300|175|9.5|850','5.0 V8 CNG|4951|380|480|235|13.0|3300','5.7 V8 CNG|5654|330|500|238|13.5|2900','6.0 V8 CNG HD|5967|300|560|260|14.5|2700']]
],
exotic:[
['Роторные Ванкель',['Ванкель 1.3 13B атмо|1308|231|211|120|13.5|900','Ванкель 1.3 13B-REW турбо|1308|280|314|130|14.5|1500','Ванкель 2.0 3-роторный|1962|350|370|150|16.0|3500','Ванкель 2.6 4-роторный|2616|700|600|165|20.0|9000']],
['Экзотика',['Двухтактный 2.0 ретро|1998|85|150|95|11.0|300','Паровой ретро|0|60|900|220|35.0|1200','Газотурбинный 380 л.с.|0|380|480|150|22.0|12000','Газотурбинный 700 л.с.|0|700|720|210|30.0|30000']]
]
};
/* дополнительные двигатели: вливаются в те же группы */
const RAW2 = {
ice:[
['Рядные 3 цилиндра',['0.9 R3 турбо|875|85|145|75|4.4|260','1.0 R3 EcoBoost|999|125|200|88|5.5|320','1.5 R3 атмо|1498|100|140|98|6.0|300']],
['Рядные 4 цилиндра',['1.3 R4 атмо|1299|90|120|92|6.0|240','1.5 R4 атмо|1498|120|145|100|6.8|300','1.5 R4 турбо|1498|170|280|112|6.4|420','1.6 R4 турбо Rally|1618|300|400|120|9.5|2200','1.8 R4 VVT атмо|1798|140|175|113|7.1|340','2.0 R4 Skyactiv|1998|165|213|118|7.4|420','2.0 R4 турбо Hot|1998|280|380|138|9.3|1000','2.4 R4 атмо|2354|180|232|128|8.4|480','2.4 R4 турбо|2359|250|350|140|9.2|820','2.0 R4 турбо Cup|1998|330|420|140|10.4|1700']],
['Рядные 5 цилиндров',['2.0 R5 турбо|1984|200|300|130|9.0|700','2.3 R5 турбо|2302|220|310|135|9.4|800']],
['Рядные 6 цилиндров',['2.0 R6 турбо|1998|258|400|150|8.6|1300','3.0 R6 атмо Sport|2997|300|320|170|11.0|1900','2.6 R6 би-турбо|2568|330|432|180|11.9|2000','4.0 R6 турбо|3996|400|600|200|12.2|2900']],
['Оппозитные',['1.6 B4 атмо|1600|115|150|100|6.9|520','2.5 B4 атмо|2498|175|235|135|8.0|750','3.6 B6 атмо Sport|3600|345|390|165|11.3|2600']],
['V6',['3.7 V6 атмо|3696|330|370|185|11.5|1200','3.6 V6 атмо|3604|300|370|180|11.0|900','4.0 V6 атмо|3956|270|385|190|12.0|900','3.0 V6 нагнетатель|2995|340|450|185|11.5|1700','3.3 V6 би-турбо|3342|380|520|200|11.0|1900','2.7 V6 би-турбо|2694|325|500|190|10.5|1100']],
['V8',['4.2 V8 атмо|4163|350|450|220|13.5|1800','4.6 V8 атмо|4608|315|430|225|14.5|1600','4.8 V8 атмо|4806|400|490|228|14.8|2500','5.3 V8|5328|355|519|235|15.5|1900','5.5 V8 би-турбо|5461|500|700|235|14.5|5000','6.0 V8|5967|380|540|240|16.5|2500','6.4 V8 Hemi|6417|485|644|240|16.8|3600','7.3 V8|7293|430|636|245|18.5|2800','5.2 V8 Flat-plane|5163|526|581|215|15.5|5500','4.0 V8 турбо Race|3996|700|750|200|14.0|9000']],
['V10 и V12',['8.0 V10 атмо|7990|640|813|290|20.5|7000','5.7 V12 атмо|5710|575|600|265|18.5|9000','6.0 V12 би-турбо|5980|630|900|300|18.0|9500']],
['Ретро и классика',['1.1 R4 ретро|1093|55|85|80|8.0|140','1.6 R4 ретро|1568|75|120|88|8.5|170','2.0 R4 ретро|1998|110|165|105|9.5|200','3.0 R6 ретро|2992|170|230|160|12.5|420','4.2 R6 классика|4235|250|384|215|15.0|900','5.0 V8 классика|5013|240|400|230|17.0|1000','7.0 V8 маслкар|6997|425|650|260|20.0|2500']]
],
diesel:[
['Малые дизели',['1.7 R4 дизель|1685|115|280|125|4.4|420','1.9 R4 дизель|1896|105|250|130|4.8|380']],
['Средние дизели',['2.0 R4 дизель 170|1995|170|360|137|5.2|600','2.4 R4 дизель|2393|180|430|150|6.0|650','2.7 V6 дизель|2720|190|440|190|7.8|1100','3.0 V6 дизель 190|2993|190|450|205|7.1|1100','3.2 R5 дизель|3198|200|470|215|8.5|900','3.0 R6 дизель Sport|2993|350|700|230|8.4|2300']],
['Большие дизели',['4.0 V8 дизель|3956|421|900|265|10.0|3200','5.0 V8 дизель|4951|312|750|290|11.0|2300','6.6 V8 дизель Duramax|6599|445|1234|420|17.0|3600']]
],
hev:[
['Атмосферные гибриды',['1.5 R3 HEV|1497|120|150|120|3.9|650','1.6 R4 HEV Atkinson|1598|141|265|130|4.1|700']],
['Турбогибриды',['2.0 R4 HEV Sport|1998|220|350|165|5.4|1500','3.0 R6 HEV|2998|380|600|220|7.6|3200']],
['Мягкие гибриды 48 В',['1.5 R4 MHEV 48V Eco|1498|130|230|112|5.0|580','2.0 R4 MHEV 48V Sport|1998|245|400|150|6.4|1300','3.0 V6 MHEV 48V|2995|340|500|190|8.0|2100']],
['Гибридные суперкары',['3.0 V6 HEV Sport|2995|520|700|240|8.5|9000']]
],
phev:[
['Компактные PHEV',['1.5 R3 PHEV Compact|1497|150|290|145|4.4|1150|12|60','1.6 R4 PHEV Eco|1598|180|320|160|4.8|1500|14|65']],
['Большие PHEV',['2.0 R4 PHEV Offroad|1998|320|500|230|7.9|3600|20|50','3.0 V6 PHEV|2995|385|520|215|8.2|4400|18|70']],
['Суперкары PHEV',['3.0 V6 PHEV Super|2992|730|900|265|9.8|12000|15|40']]
],
bev:[
['Компактные моторы',['EM-25 микро|34|85|30|9.5|120','EM-40|54|140|40|10.5|190','EM-60 Eco|82|180|52|11.5|260','EM-80|109|230|60|12.2|350']],
['Средние моторы',['EM-140|190|340|92|14.8|700','EM-160|218|370|97|15.2|840','EM-220|299|460|112|16.0|1450']],
['Мощные моторы',['EM-280|381|580|124|17.3|2100','EM-320|435|650|135|17.9|2600','EM-380|517|750|145|18.6|3500']],
['Спортивные SiC',['EM-650 SiC|884|1100|175|22.0|11000','EM-700 SiC|952|1250|190|22.5|12500','EM-850 SiC|1156|1550|210|24.0|18000','EM-950 Hyper|1292|1800|225|26.0|25000']],
['Аксиальные (лёгкие)',['AF-80 axial|109|220|30|11.5|600','AF-160 axial|218|380|45|13.4|1300','AF-280 axial|381|600|55|15.5|2600','AF-420 axial|571|800|65|16.8|5200','AF-600 axial|816|1000|75|18.5|9500']]
],
fcev:[
['Топливный элемент',['FC 85 кВт|116|280|235|0.92|5000','FC 115 кВт|156|330|250|0.97|6000','FC 230 кВт|313|480|310|1.08|10500','FC 350 Hyper|476|720|365|1.28|22000']],
['Водородный ДВС',['H2 ДВС 3.0 V6|2998|380|520|175|2.1|3200','H2 ДВС 5.0 V8 турбо|4999|560|800|230|2.9|6500']]
],
gas:[
['Газовые (метан)',['1.0 R3 CNG|999|90|160|85|4.7|260','1.5 R4 CNG|1498|130|210|110|5.6|400','1.8 R4 CNG|1798|140|180|120|6.8|420','2.0 R4 CNG|1998|150|200|125|7.0|450','3.5 V6 CNG|3456|250|340|180|9.8|900','4.0 V8 CNG|3996|320|450|215|12.5|2200']]
],
exotic:[
['Роторные Ванкель',['Ванкель 0.65 микро|654|100|110|70|9.0|450','Ванкель 1.3 Renesis|1308|250|216|110|13.0|1000','Ванкель 1.3 Race|1308|400|400|125|15.0|3000']],
['Экзотика',['Двухтактный 0.5 мото-мотор|499|45|60|40|6.0|180','Стирлинг 90 л.с.|0|90|300|180|8.0|2500','Газотурбинный 1000 л.с.|0|1000|900|260|36.0|60000','Паровой 120 л.с.|0|120|1200|240|40.0|1800']]
]
};
for (const k in RAW2) RAW2[k].forEach(([sub, rows]) => { const g = RAW[k].find(x => x[0] === sub); g ? g[1].push(...rows) : RAW[k].push([sub, rows]); });
const ENG = [], ENGBY = {};
for (const pt in RAW) { let i = 0; RAW[pt].forEach(([sub, rows]) => rows.forEach(r => {
  const f = r.split('|'); let o;
  if (pt === 'bev' || pt === 'fcev' && !/ДВС/.test(f[0])) o = {name:f[0],cc:0,hp:+f[1],nm:+f[2],kg:+f[3],cons:+f[4],price:+f[5]};
  else o = {name:f[0],cc:+f[1],hp:+f[2],nm:+f[3],kg:+f[4],cons:+f[5],price:+f[6]};
  if (pt === 'phev') { o.batt = +f[7]; o.evr = +f[8]; }
  o.id = pt + '-' + (i++); o.pt = pt; o.sub = sub; ENG.push(o); ENGBY[o.id] = o;
})); }

/* bay — максимальная масса мотора, которая помещается в моторный отсек */
const BODY = [
 {id:'hatch',name:'Хэтчбек',mass:860,cda:.62,tank:45,seats:5,price:650,ride:0,bay:220,w:[14,20]},
 {id:'sedan',name:'Седан',mass:1000,cda:.58,tank:55,seats:5,price:800,ride:0,bay:330,w:[15,22]},
 {id:'liftback',name:'Лифтбек',mass:1020,cda:.57,tank:58,seats:5,price:1000,ride:0,bay:320,w:[16,21]},
 {id:'wagon',name:'Универсал',mass:1050,cda:.64,tank:60,seats:5,price:900,ride:2,bay:300,w:[15,21]},
 {id:'coupe',name:'Купе',mass:920,cda:.55,tank:50,seats:4,price:1100,ride:0,bay:330,w:[16,22]},
 {id:'cabrio',name:'Кабриолет',mass:1020,cda:.60,tank:52,seats:2,price:1600,ride:0,bay:330,w:[16,22]},
 {id:'cross',name:'Кроссовер',mass:1230,cda:.78,tank:60,seats:5,price:1100,ride:6,bay:300,w:[16,23]},
 {id:'suv',name:'Внедорожник',mass:1450,cda:.95,tank:75,seats:7,price:1500,ride:10,bay:400,w:[16,24]},
 {id:'minivan',name:'Минивэн',mass:1350,cda:.85,tank:65,seats:7,price:1200,ride:2,bay:260,w:[15,20]},
 {id:'pickup',name:'Пикап',mass:1500,cda:1.05,tank:80,seats:5,price:1400,ride:12,bay:420,w:[16,22]},
 {id:'super',name:'Спорткар',mass:820,cda:.50,tank:70,seats:2,price:3500,ride:-2,bay:450,w:[18,24]}
];
const MAT = [
 {id:'steel',name:'Сталь',sub:'Стандарт',k:1,price:0},
 {id:'alu',name:'Алюминий',sub:'−14% массы',k:.86,price:350},
 {id:'carbon',name:'Карбон',sub:'−32% массы',k:.68,price:1800}
];
const COLORS = [
 ['Белый перламутр','#F2F2EE'],['Чёрный металлик','#15171A'],['Серебро','#B8BEC4'],['Графит','#3A4046'],
 ['Красный','#C8202E'],['Тёмно-синий','#123A7A'],['Электрик','#1E6BFF'],['Британский зелёный','#1F4D37'],
 ['Оранжевый','#E8641B'],['Жёлтый','#F2C200'],['Бирюзовый','#1BA3A0'],['Фиолетовый','#5B2A86'],
 ['Бордо','#5A1423'],['Песочный','#C9B38A'],['Розовый','#E86AA0']
];
/* pts — для каких силовых установок; maxNm — предел по моменту; cap — предел скорости по передачам; acc/cons — коэффициенты */
const TRT = [
 {id:'man',name:'Механика',sub:'Рычаг и сцепление'},
 {id:'auto',name:'Автомат',sub:'Гидротрансформатор'},
 {id:'robot',name:'Робот',sub:'Автоматизированная механика'},
 {id:'cvt',name:'Вариатор',sub:'Плавное изменение передачи'},
 {id:'seq',name:'Секвентальная',sub:'Спортивная, быстрые переключения'},
 {id:'hyb',name:'Гибридная',sub:'Для гибридных установок'},
 {id:'ev',name:'Редуктор',sub:'Для электро и водорода'}
];
const ICE_ALL = ['ice','diesel','gas','exotic'], ICE_HYB = ['ice','diesel','gas','exotic','hev','phev'];
const TR = [
 {id:'m4',type:'man',name:'МКПП, 4 ступени',short:'4 ступени',eff:.93,kg:40,price:0,maxNm:250,cap:175,acc:1.06,cons:1.02,pts:ICE_ALL},
 {id:'m5',type:'man',name:'МКПП, 5 ступеней',short:'5 ступеней',eff:.93,kg:45,price:0,maxNm:350,cap:215,acc:1.04,cons:.98,pts:ICE_ALL},
 {id:'m6',type:'man',name:'МКПП, 6 ступеней',short:'6 ступеней',eff:.94,kg:55,price:40,maxNm:650,cap:340,acc:1.02,cons:.97,pts:ICE_ALL},
 {id:'m6h',type:'man',name:'МКПП, 6 ступеней усиленная',short:'6 ступеней усиленная',eff:.94,kg:68,price:140,maxNm:950,cap:360,acc:1.02,cons:.98,pts:ICE_ALL},
 {id:'m7',type:'man',name:'МКПП, 7 ступеней',short:'7 ступеней',eff:.94,kg:62,price:90,maxNm:700,cap:360,acc:1.02,cons:.96,pts:ICE_ALL},
 {id:'a4',type:'auto',name:'Автомат, 4 ступени',short:'4 ступени',eff:.84,kg:70,price:40,maxNm:300,cap:190,acc:1.08,cons:1.06,pts:ICE_ALL},
 {id:'a5',type:'auto',name:'Автомат, 5 ступеней',short:'5 ступеней',eff:.85,kg:75,price:60,maxNm:350,cap:210,acc:1.07,cons:1.04,pts:ICE_ALL},
 {id:'a6',type:'auto',name:'Автомат, 6 ступеней',short:'6 ступеней',eff:.87,kg:85,price:80,maxNm:450,cap:235,acc:1.05,cons:1.03,pts:ICE_ALL},
 {id:'a7',type:'auto',name:'Автомат, 7 ступеней',short:'7 ступеней',eff:.89,kg:88,price:110,maxNm:600,cap:300,acc:1.02,cons:1.0,pts:ICE_ALL},
 {id:'a8',type:'auto',name:'Автомат, 8 ступеней',short:'8 ступеней',eff:.91,kg:90,price:150,maxNm:800,cap:380,acc:1.0,cons:.97,pts:ICE_HYB},
 {id:'a9',type:'auto',name:'Автомат, 9 ступеней',short:'9 ступеней',eff:.91,kg:92,price:180,maxNm:900,cap:400,acc:.995,cons:.96,pts:ICE_HYB},
 {id:'a10',type:'auto',name:'Автомат, 10 ступеней',short:'10 ступеней',eff:.92,kg:95,price:220,maxNm:1000,cap:420,acc:.99,cons:.95,pts:ICE_HYB},
 {id:'a10h',type:'auto',name:'Автомат, 10 ступеней HD',short:'10 ступеней HD',eff:.91,kg:140,price:400,maxNm:1400,cap:300,acc:1.0,cons:1.0,pts:['ice','diesel','gas']},
 {id:'amt5',type:'robot',name:'Робот, 5 ступеней (одно сцепление)',short:'5 ступеней, одно сцепление',eff:.90,kg:55,price:50,maxNm:220,cap:190,acc:1.08,cons:.98,pts:['ice','gas']},
 {id:'dct6',type:'robot',name:'Робот DCT, 6 ступеней (сухое)',short:'6 ступеней, сухое сцепление',eff:.93,kg:75,price:110,maxNm:300,cap:240,acc:.99,cons:.96,pts:['ice','gas','hev']},
 {id:'dct7',type:'robot',name:'Робот DCT, 7 ступеней (сухое)',short:'7 ступеней, сухое сцепление',eff:.93,kg:80,price:130,maxNm:450,cap:330,acc:.97,cons:.96,pts:['ice','gas','hev']},
 {id:'dct7w',type:'robot',name:'Робот DCT, 7 ступеней (мокрое)',short:'7 ступеней, мокрое сцепление',eff:.94,kg:90,price:230,maxNm:750,cap:380,acc:.96,cons:.97,pts:ICE_HYB},
 {id:'dct8',type:'robot',name:'Робот DCT, 8 ступеней (мокрое)',short:'8 ступеней, мокрое сцепление',eff:.94,kg:95,price:250,maxNm:900,cap:420,acc:.95,cons:.97,pts:ICE_HYB},
 {id:'dct9',type:'robot',name:'Робот DCT, 9 ступеней (мокрое)',short:'9 ступеней, мокрое сцепление',eff:.94,kg:100,price:320,maxNm:1100,cap:440,acc:.94,cons:.96,pts:ICE_HYB},
 {id:'cvt',type:'cvt',name:'Вариатор ремённый',short:'Ремённый',eff:.88,kg:70,price:100,maxNm:300,cap:200,acc:1.04,cons:.93,pts:['ice','gas','hev']},
 {id:'cvtc',type:'cvt',name:'Вариатор цепной',short:'Цепной',eff:.90,kg:75,price:160,maxNm:400,cap:210,acc:1.03,cons:.92,pts:['ice','gas','hev']},
 {id:'cvts',type:'cvt',name:'Вариатор с 8 виртуальными ступенями',short:'8 виртуальных ступеней',eff:.89,kg:72,price:140,maxNm:350,cap:215,acc:1.02,cons:.94,pts:['ice','gas','hev']},
 {id:'seq5',type:'seq',name:'Секвентальная, 5 ступеней',short:'5 ступеней',eff:.95,kg:55,price:600,maxNm:900,cap:380,acc:.95,cons:1.03,pts:['ice','exotic']},
 {id:'seq',type:'seq',name:'Секвентальная, 6 ступеней',short:'6 ступеней',eff:.95,kg:60,price:800,maxNm:1200,cap:420,acc:.94,cons:1.03,pts:['ice','exotic']},
 {id:'seq7',type:'seq',name:'Секвентальная, 7 ступеней',short:'7 ступеней',eff:.95,kg:64,price:1000,maxNm:1700,cap:440,acc:.93,cons:1.03,pts:['ice','exotic']},
 {id:'ecvt',type:'hyb',name:'Гибридная e-CVT (планетарная)',short:'Планетарная e-CVT',eff:.90,kg:60,price:150,maxNm:450,cap:190,acc:1.0,cons:.92,pts:['hev','phev']},
 {id:'dht',type:'hyb',name:'Гибридная DHT (два мотора)',short:'DHT, два мотора',eff:.92,kg:70,price:300,maxNm:800,cap:240,acc:.98,cons:.94,pts:['hev','phev']},
 {id:'dhth',type:'hyb',name:'Гибридная DHT усиленная',short:'DHT усиленная',eff:.93,kg:90,price:600,maxNm:1300,cap:330,acc:.96,cons:.95,pts:['hev','phev']},
 {id:'ser',type:'hyb',name:'Последовательный гибрид',short:'Последовательный',eff:.91,kg:30,price:200,maxNm:700,cap:180,acc:.99,cons:.95,pts:['hev','phev']},
 {id:'red1',type:'ev',name:'Редуктор, 1 ступень',short:'1 ступень',eff:.97,kg:35,price:0,maxNm:3500,cap:260,acc:.97,cons:1.0,pts:['bev','fcev']},
 {id:'red2',type:'ev',name:'Редуктор, 2 ступени',short:'2 ступени',eff:.96,kg:55,price:600,maxNm:4000,cap:420,acc:.94,cons:1.02,pts:['bev','fcev']},
 {id:'red3',type:'ev',name:'Редуктор, 3 ступени (спорт)',short:'3 ступени, спорт',eff:.95,kg:70,price:1100,maxNm:4500,cap:450,acc:.93,cons:1.03,pts:['bev','fcev']}
];
const TR_PREF = {man:'m6',auto:'a8',robot:'dct8',cvt:'cvt',seq:'seq',hyb:'ecvt',ev:'red1'};
const ALL_PT = ['ice','diesel','hev','phev','fcev','gas','exotic','bev'];
const DRV = [
 {id:'fwd',name:'Передний (FWD)',sub:'Экономичный и простой',eff:.98,kg:0,price:0,tmin:4.0,cons:1.0,pts:ALL_PT},
 {id:'rwd',name:'Задний (RWD)',sub:'Классика, хороший баланс',eff:.96,kg:25,price:60,tmin:2.9,cons:1.02,pts:ALL_PT},
 {id:'awd',name:'Полный (AWD)',sub:'Лучший старт и сцепление',eff:.93,kg:80,price:220,tmin:2.0,cons:1.07,pts:ALL_PT,ev:{eff:.97,kg:20,price:100,tmin:1.8,cons:1.05}}
];
const MOTORS = {fwd:1,rwd:1,awd:2};
const BATT_KWH = [20,30,40,50,60,75,90,110,130,160];
const CHEM = [
 {id:'lfp',name:'LFP',sub:'Дёшево, долговечно',kg:6.4,c:4,price:11},
 {id:'nmc',name:'NMC',sub:'Баланс',kg:5.0,c:6.5,price:15},
 {id:'ss',name:'Твердотельная',sub:'Лёгкая, мощная',kg:3.4,c:10,price:38}
];
const TIRE = [
 {id:'comfort',name:'Комфорт',sub:'Тише и экономичнее',grip:.95,cons:.97,rr:.9,price:0},
 {id:'allr',name:'Универсальные',sub:'Всесезонные',grip:1.0,cons:1.0,rr:1.0,price:0},
 {id:'sport',name:'Спорт',sub:'Больше сцепления',grip:1.12,cons:1.04,rr:1.1,price:60},
 {id:'slick',name:'Полуслики',sub:'Трековые',grip:1.28,cons:1.10,rr:1.3,price:180,not:['suv','pickup','minivan']},
 {id:'winter',name:'Зимние шипованные',sub:'Лёд и снег',grip:.9,cons:1.05,rr:1.2,price:40},
 {id:'at',name:'Внедорожные AT',sub:'Грязь и песок',grip:.92,cons:1.08,rr:1.3,price:70,only:['suv','pickup','cross','wagon']}
];
const BRAKE = [
 {id:'basic',name:'Базовые (диск + барабан)',sub:'Для мощности до 150 л.с.',a:8.2,rec:150,kg:0,price:0,look:'plain'},
 {id:'vent',name:'Вентилируемые стальные',sub:'Для мощности до 350 л.с.',a:9.2,rec:350,kg:0,price:60,look:'plain'},
 {id:'perf',name:'Перфорированные',sub:'Для мощности до 550 л.с.',a:9.8,rec:550,kg:-1,price:120,look:'drill'},
 {id:'float',name:'Составные плавающие',sub:'Для мощности до 750 л.с.',a:10.4,rec:750,kg:-4,price:300,look:'slot'},
 {id:'ccb',name:'Карбон-керамика',sub:'Для мощности до 1500 л.с.',a:11.4,rec:1500,kg:-14,price:900,look:'ceramic'}
];
const AERO = [
 {id:'std',name:'Стандартная',sub:'Без обвеса',cda:1,grip:1,kg:0,price:0},
 {id:'lip',name:'Спойлер',sub:'Небольшой прижим',cda:1.02,grip:1.02,kg:4,price:30},
 {id:'kit',name:'Аэрообвес',sub:'Сплиттер, пороги, антикрыло',cda:1.08,grip:1.07,kg:14,price:150},
 {id:'act',name:'Активная аэродинамика',sub:'Подвижное крыло',cda:.98,grip:1.06,kg:22,price:600},
 {id:'race',name:'Гоночное крыло',sub:'Максимальный прижим',cda:1.18,grip:1.14,kg:25,price:350}
];

/* крыша: что можно поставить сверху */
const ROOF = [
 {id:'none',name:'Без доп. опций',sub:'Обычная крыша',kg:0,cda:1,price:0},
 {id:'sun',name:'Люк',sub:'Стеклянный люк',kg:18,cda:1,price:60},
 {id:'pano',name:'Панорамная крыша',sub:'Большое стекло с люком',kg:35,cda:1,price:150},
 {id:'glass',name:'Стеклянная крыша',sub:'Сплошное стекло',kg:30,cda:1,price:200},
 {id:'rack',name:'Багажник',sub:'Рейлинги и поперечины',kg:8,cda:1.03,price:30},
 {id:'box',name:'Бокс на крыше',sub:'Грузовой бокс',kg:16,cda:1.12,price:55},
 {id:'tent',name:'Палатка',sub:'Для путешествий',kg:55,cda:1.14,price:120,only:['suv','pickup','cross','wagon']},
 {id:'carbon',name:'Карбоновая крыша',sub:'Легче и жёстче',kg:-9,cda:1,price:300},
 {id:'black',name:'Чёрная крыша',sub:'Контрастный цвет',kg:0,cda:1,price:40}
];
/* диски: рисунок и цвет */
const RIM = [
 {id:'stamp',name:'Штампованные',sub:'Сталь с колпаками',kg:8,cons:1.01,price:0},
 {id:'cast10',name:'Литые, 10 спиц',sub:'Классика',kg:0,cons:1,price:40},
 {id:'cast5',name:'Пятилучевые',sub:'Крупные спицы',kg:0,cons:1,price:55},
 {id:'twin',name:'Двойные спицы',sub:'Пять пар спиц',kg:0,cons:1,price:75},
 {id:'mesh',name:'Сетчатые',sub:'Перекрёстная сетка',kg:2,cons:1,price:130},
 {id:'turbine',name:'Турбина',sub:'Изогнутые лопасти',kg:1,cons:1.005,price:95},
 {id:'star',name:'Звезда',sub:'Семь лучей',kg:0,cons:1,price:90},
 {id:'flower',name:'Лепестки',sub:'Десять лепестков',kg:0,cons:1,price:85},
 {id:'aero',name:'Аэродиски',sub:'Закрытые, экономичные',kg:3,cons:.97,price:160},
 {id:'forged',name:'Кованые',sub:'Лёгкие, шесть спиц',kg:-12,cons:.99,price:480},
 {id:'wire',name:'Спицованные',sub:'Ретро, проволочные',kg:6,cons:1.01,price:190},
 {id:'lock',name:'Гоночные с гайкой',sub:'Центральная гайка',kg:-8,cons:.99,price:720}
];
const RIMC = [
 {id:'silver',name:'Серебро',c:'#D6DBE0'},{id:'graphite',name:'Графит',c:'#4B5158'},{id:'black',name:'Чёрный глянец',c:'#1A1D21'},
 {id:'gold',name:'Золото',c:'#D4A94A'},{id:'bronze',name:'Бронза',c:'#9A6A3C'},{id:'red',name:'Красный',c:'#C7222E'},
 {id:'blue',name:'Синий',c:'#2A58C9'},{id:'white',name:'Белый',c:'#F2F3F5'}
];
const ABS = [
 {id:'on',name:'С ABS',sub:'Колёса не блокируются при торможении',kg:3,price:30},
 {id:'off',name:'Без ABS',sub:'Проще и дешевле, тормозной путь длиннее',kg:0,price:0}
];
/* ёмкость топлива и батарей */
const TANKS = [35,45,55,65,75,90,110,140];
const GASV = [15,20,25,30,40,50];
const H2S = [3,4,5,6,7,8];
const PBS = [9,12,15,18,22,26,30,40];
const HBS = [1,1.5,2,3,5];
const nearest = (arr, v) => arr.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
/* транспортный налог на легковые авто: рубли с 1 л.с. по ступеням мощности (верхняя граница, ставка) */
const TAX = {
  moscow:{name:'Москва, 2026', evFree:true, note:'Ставки по закону города Москвы от 09.07.2008 № 33. Электромобили в Москве освобождены от налога до конца 2029 года.', br:[[100,14],[125,25],[150,31],[200,50],[225,75],[250,75],[Infinity,150]]},
  rf:{name:'Базовые ставки НК РФ', evFree:false, note:'Базовые ставки статьи 361 Налогового кодекса. Регионы вправе менять их в несколько раз.', br:[[100,2.5],[150,3.5],[200,5],[250,7.5],[Infinity,15]]}
};

/* ===== ЛОГИКА СОВМЕСТИМОСТИ И РАСЧЁТ ===== */
const G = 9.81;
const by = (arr, id) => arr.find(x => x.id === id);
const motorsOf = s => s.pt === 'bev' ? (MOTORS[s.drive] || 1) : 1;

function engBlock(e, s) {
  const b = by(BODY, s.body);
  if (e.kg > b.bay) return 'Не помещается в моторный отсек';
  return '';
}
function trBlock(t, s) {
  const e = ENGBY[s.eng];
  if (!t.pts.includes(s.pt)) return 'Не подходит к этой силовой установке';
  if (e && e.nm > t.maxNm) return 'Не выдержит ' + e.nm + ' Нм';
  return '';
}
function drvBlock(d, s) {
  if (!d.pts.includes(s.pt)) return 'Не подходит к этой установке';
  return '';
}
function tireBlock(t, s) {
  if (t.not && t.not.includes(s.body)) return 'Не для этого кузова';
  if (t.only && !t.only.includes(s.body)) return 'Только для внедорожных кузовов';
  return '';
}
function roofBlock(r, s) {
  if (r.id !== 'none' && s.body === 'cabrio') return 'У кабриолета нет крыши';
  if (r.only && !r.only.includes(s.body)) return 'Только для внедорожных кузовов';
  return '';
}
/* какие типы коробок есть для этой установки и можно ли их выбрать по моменту */
function trTypeInfo(t, s) {
  const list = TR.filter(x => x.type === t.id && x.pts.includes(s.pt));
  if (!list.length) return null;
  const ok = list.some(x => !trBlock(x, s));
  return {list, block: ok ? '' : 'Не выдержит момент двигателя'};
}
function wheelsFor(s) { const w = by(BODY, s.body).w, r = []; for (let i = w[0]; i <= w[1]; i++) r.push(i); return r; }

/* приводит выбор к допустимому состоянию и заполняет недостающие поля */
function fix(s) {
  if (!by(PT, s.pt)) s.pt = 'ice';
  if (!by(BODY, s.body)) s.body = 'sedan';
  const b = by(BODY, s.body);
  const engs = ENG.filter(e => e.pt === s.pt);
  const okE = engs.filter(e => !engBlock(e, s));
  if (!ENGBY[s.eng] || ENGBY[s.eng].pt !== s.pt || engBlock(ENGBY[s.eng], s)) {
    const pool = okE.length ? okE : engs;
    s.eng = pool[Math.floor(pool.length / 3)].id;
  }
  const e = ENGBY[s.eng];
  if (!by(DRV, s.drive) || drvBlock(by(DRV, s.drive), s)) s.drive = (DRV.find(d => !drvBlock(d, s)) || DRV[0]).id;
  const prev = by(TR, s.tr);
  if (!prev || trBlock(prev, s)) {
    const ok = TR.filter(t => !trBlock(t, s));
    const same = prev ? ok.filter(t => t.type === prev.type) : [];
    const pool = same.length ? same : ok;
    const pref = pool.find(t => TR_PREF[t.type] === t.id) || pool.find(t => t.id === 'a8') || pool[0];
    s.tr = (pref || TR.find(t => t.pts.includes(s.pt))).id;
  }
  if (!BATT_KWH.includes(s.kwh)) s.kwh = 75;
  if (!by(CHEM, s.chem)) s.chem = 'nmc';
  if (!TANKS.includes(s.tank)) s.tank = nearest(TANKS, b.tank);
  if (!GASV.includes(s.gasv)) s.gasv = nearest(GASV, b.tank * .5);
  if (!H2S.includes(s.h2)) s.h2 = nearest(H2S, b.tank * .1);
  if (!PBS.includes(s.pb)) s.pb = nearest(PBS, e.batt || 15);
  if (!HBS.includes(s.hb)) s.hb = 1.5;
  const ws = wheelsFor(s);
  if (!ws.includes(s.wheel)) s.wheel = Math.min(Math.max(s.wheel, ws[0]), ws[ws.length - 1]);
  if (!by(TIRE, s.tire) || tireBlock(by(TIRE, s.tire), s)) s.tire = 'allr';
  if (!by(RIM, s.rim)) s.rim = 'cast10';
  if (!by(RIMC, s.rimc)) s.rimc = 'silver';
  if (!by(BRAKE, s.brake)) s.brake = 'vent';
  if (!by(ABS, s.abs)) s.abs = 'on';
  if (!by(AERO, s.aero)) s.aero = 'std';
  if (!by(MAT, s.mat)) s.mat = 'steel';
  if (!by(ROOF, s.roof) || roofBlock(by(ROOF, s.roof), s)) s.roof = 'none';
  if (typeof s.color !== 'string' || !/^#[0-9a-fA-F]{6}$/.test(s.color)) s.color = '#3A4046';
  return s;
}
const sizeGrip = w => w <= 15 ? .9 : w <= 17 ? .96 : w <= 19 ? 1 : w <= 21 ? 1.03 : 1.04;

function topSpeed(P, cda, m, rr) {
  let lo = 5, hi = 140;
  for (let i = 0; i < 40; i++) {
    const v = (lo + hi) / 2;
    const need = v * (.5 * 1.2 * cda * v * v + rr * m * G);
    need > P ? hi = v : lo = v;
  }
  return lo * 3.6;
}

function compute(s) {
  const b = by(BODY, s.body), mat = by(MAT, s.mat), e = ENGBY[s.eng], tr = by(TR, s.tr);
  const tire = by(TIRE, s.tire), br = by(BRAKE, s.brake), aero = by(AERO, s.aero), pt = s.pt;
  const roof = by(ROOF, s.roof), rim = by(RIM, s.rim), abs = by(ABS, s.abs);
  let dr = by(DRV, s.drive);
  const nm = motorsOf(s), isEV = pt === 'bev';
  if (isEV && dr.ev) dr = Object.assign({}, dr, dr.ev);
  const ch = by(CHEM, s.chem);
  let battKwh = 0, battKg = 0, fuelKg = 0, h2 = 0;
  if (isEV) { battKwh = s.kwh; battKg = s.kwh * ch.kg; }
  else if (pt === 'phev') { battKwh = s.pb; battKg = s.pb * 5.2; }
  else if (pt === 'hev') { battKwh = s.hb; battKg = s.hb * 7; }
  if (pt === 'ice' || pt === 'diesel' || pt === 'hev' || pt === 'phev' || pt === 'exotic') fuelKg = s.tank * (pt === 'phev' ? .6 : .76);
  if (pt === 'gas') fuelKg = s.gasv * 1.5;
  if (pt === 'fcev') { h2 = s.h2; fuelKg = h2 * 18; }
  const wheelKg = 4 * (9 + (s.wheel - 14) * 1.6) + rim.kg;
  const mass = b.mass * mat.k + e.kg * nm + 45 + tr.kg + dr.kg + (isEV ? (nm - 1) * 20 : 0) + battKg + fuelKg + wheelKg + br.kg + aero.kg + roof.kg + abs.kg;

  let hp = e.hp * nm, battLimited = false;
  if (isEV) {
    const lim = s.kwh * ch.c * 1.341;
    if (lim < hp) { hp = lim; battLimited = true; }
  }
  const hpW = hp * tr.eff * dr.eff;
  const nmTot = e.nm * nm;
  const cda = b.cda * aero.cda * roof.cda;
  const rr = .010 * tire.rr;
  const vFree = topSpeed(hpW * 745.7, cda * 1.5, mass, rr);
  const vmax = Math.min(vFree, tr.cap), capped = vFree > tr.cap;

  const r = mass / hpW;
  const tPow = 1.25 * Math.pow(r, .85) * tr.acc;
  const grip = tire.grip * sizeGrip(s.wheel);
  const tMin = dr.tmin / grip;
  const t100 = vmax < 100 ? null : Math.pow(Math.pow(tPow, 4) + Math.pow(tMin, 4), .25);
  let tau = 0, t200 = null;
  if (t100 && vmax > 101) { tau = -t100 / Math.log(1 - 100 / vmax); if (vmax > 203) t200 = -tau * Math.log(1 - 200 / vmax); }

  const hybBat = pt === 'hev' ? 1 - (s.hb - 1.5) * .012 : 1;
  let cons = e.cons * Math.pow(mass / 1500, .7) * Math.pow(cda / .6, .3) * tr.cons * dr.cons * tire.cons * rim.cons * hybBat * (1 + (s.wheel - 17) * .012);
  let range = 0, evRange = 0;
  if (pt === 'bev') range = battKwh * .92 / cons * 100;
  else if (pt === 'fcev') range = h2 / cons * 100;
  else if (pt === 'gas') range = s.gasv / cons * 100;
  else if (pt === 'phev') { range = s.tank * .8 / cons * 100; evRange = e.evr * (s.pb / e.batt) * Math.pow(1500 / mass, .7) / tire.cons; }
  else range = s.tank / cons * 100;

  const over = Math.max(0, hp / br.rec - 1), fade = Math.max(.72, 1 - over * .12);
  const aTire = .92 * grip * G * (1 + (aero.grip - 1) * .4);
  const aBr = br.a * fade * Math.pow(1500 / mass, .08) * 1.0;
  const absK = abs.id === 'on' ? 1 : .89;
  const a = Math.min(aTire, aBr) * absK;
  const d100 = 27.78 * 27.78 / (2 * a), tb = 27.78 / a;
  const d200 = 55.56 * 55.56 / (2 * a) * 1.1;
  const latG = .88 * grip * (1 + (aero.grip - 1) * .8);

  const score = Math.max(0, Math.min(1, 1 - ((t100 || 14) - 2) / 12)) * 40 + Math.max(0, Math.min(1, (vmax - 130) / 270)) * 30
    + Math.max(0, Math.min(1, (45 - d100) / 15)) * 15 + Math.max(0, Math.min(1, (latG - .7) / .8)) * 15;
  const cls = score >= 88 ? 'Гиперкар' : score >= 76 ? 'Суперкар' : score >= 62 ? 'Спорт' : score >= 46 ? 'Хот-класс' : score >= 32 ? 'Бодрый' : 'Городской';

  const price = (b.price + mat.price + e.price * nm + (isEV ? s.kwh * ch.price : 0) + (pt === 'phev' ? (s.pb - e.batt) * 15 : 0) + (pt === 'hev' ? (s.hb - 1.5) * 20 : 0)
    + tr.price + dr.price + (s.wheel - 14) * 22 + rim.price + tire.price + br.price + abs.price + aero.price + roof.price) * 1000;

  const notes = [];
  if (battLimited) notes.push(['warn', 'Батарея ' + s.kwh + ' кВт·ч (' + ch.name + ') отдаёт меньше, чем просят моторы. Мощность ограничена до ' + Math.round(hp) + ' л.с. Возьмите батарею больше или другой тип.']);
  if (hp > br.rec) notes.push(['bad', 'Тормоза «' + br.name + '» рассчитаны на ' + br.rec + ' л.с., у вас ' + Math.round(hp) + '. Перегрев снизит эффективность торможения.']);
  if (abs.id === 'off') notes.push([hp > 250 ? 'bad' : 'warn', 'Без ABS при резком торможении колёса блокируются: путь длиннее на ' + Math.round((1 / absK - 1) * 100) + '%, и машина хуже слушается руля.']);
  if (capped) notes.push(['info', 'Скорость ограничена передачами: мотор мог бы разогнать до ' + Math.round(vFree) + ' км/ч, а ' + tr.name.toLowerCase() + ' даёт максимум ' + tr.cap + '.']);
  if (hpW > 300 && grip < 1.05 && dr.tmin > 2.5) notes.push(['warn', 'Мощность выше сцепления: колёса будут буксовать. Помогут спортивные шины или полный привод.']);
  if (s.drive === 'fwd' && hp > 350) notes.push(['warn', 'Передний привод с ' + Math.round(hp) + ' л.с. даст сильный увод и пробуксовку на старте.']);
  if (isEV && range < 200) notes.push(['warn', 'Запас хода всего ' + Math.round(range) + ' км. Увеличьте батарею.']);
  if (pt === 'phev') notes.push(['info', 'Плагин-гибрид: ' + Math.round(evRange) + ' км на электротяге, расход указан при пустой батарее.']);
  if (pt === 'fcev') notes.push(['info', 'Водородных заправок мало. Запас: ' + h2.toFixed(1) + ' кг водорода.']);
  if (roof.cda > 1.08) notes.push(['info', roof.name + ' увеличивает сопротивление воздуха и расход.']);
  if (t100 === null) notes.push(['bad', 'Эта сборка не доезжает до 100 км/ч. Нужен мощнее двигатель.']);

  return {b, mat, e, tr, dr, tire, br, aero, roof, rim, abs, nm, mass, hp, hpW, nmTot, vmax, vFree, capped, t100, t200, tau, cons, range, evRange,
    d100, tb, d200, latG, score, cls, price, notes, battKwh, battKg, h2, battLimited, r};
}

/* транспортный налог: ставка по ступени мощности применяется ко всем лошадиным силам */
function taxLabel(i, br) {
  const lo = i ? br[i - 1][0] : 0, hi = br[i][0];
  return !i ? 'до ' + hi + ' включительно' : hi === Infinity ? 'свыше ' + lo : 'свыше ' + lo + ' до ' + hi;
}
function taxCalc(c, s, region) {
  const R = TAX[region] || TAX.moscow, hp = Math.round(c.hp);
  const i = R.br.findIndex(b => hp <= b[0]), rate = R.br[i][1];
  const free = R.evFree && s.pt === 'bev';
  const coef = c.price >= 10e6 ? 3 : 1;
  const base = Math.round(hp * rate * 100) / 100;
  return {R, hp, i, rate, free, coef, base, total: free ? 0 : Math.round(base * coef)};
}

const unitOf = pt => by(PT, pt).unit;
const fmt = (n, d = 0) => n.toLocaleString('ru-RU', {minimumFractionDigits: d, maximumFractionDigits: d});
const money = v => v >= 1e6 ? fmt(v / 1e6, 1) + ' млн ₽' : fmt(Math.round(v / 1000)) + ' тыс ₽';
const rub = v => fmt(Math.round(v)) + ' ₽';

/* ===== ОТРИСОВКА МАКЕТА (SVG, вид сбоку, перед справа) ===== */
function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = p < 0 ? 0 : 255, t = Math.abs(p);
  r = Math.round((f - r) * t + r); g = Math.round((f - g) * t + g); b = Math.round((f - b) * t + b);
  return '#' + (1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1);
}
const SHAPE = {
  hatch:{t:44,ty:78,tx:58,rx:114,rf:34,fx:282,wx:340,hy:80,nx:460,doors:4},
  sedan:{t:42,ty:76,tx:122,rx:184,rf:34,fx:274,wx:336,hy:78,nx:462,doors:4},
  liftback:{t:42,ty:70,tx:86,rx:162,rf:34,fx:276,wx:338,hy:78,nx:462,doors:4},
  wagon:{t:44,ty:48,tx:54,rx:70,rf:33,fx:288,wx:342,hy:80,nx:460,doors:4,rails:1},
  coupe:{t:42,ty:78,tx:108,rx:192,rf:42,fx:264,wx:342,hy:82,nx:462,doors:2},
  cross:{t:44,ty:54,tx:56,rx:76,rf:30,fx:294,wx:346,hy:76,nx:460,doors:4,rails:1},
  suv:{t:44,ty:44,tx:52,rx:64,rf:22,fx:304,wx:350,hy:70,nx:460,doors:4,rails:1},
  minivan:{t:46,ty:42,tx:54,rx:64,rf:20,fx:324,wx:384,hy:78,nx:456,doors:4},
  super:{t:46,ty:92,tx:96,rx:202,rf:62,fx:272,wx:366,hy:100,nx:464,doors:2}
};
function bodyGeometry(id) {
  const base = {sill:144, doorsF:336};
  if (id === 'pickup') return Object.assign(base, {t:44, ty:78, nx:460, hy:82, rf:32, wx:340, fx:290, rx:200, tx:56, belt:76, doors:4, pick:1,
    path:'M44 144 L44 84 Q44 78 54 78 L196 78 L200 56 C206 38 216 32 236 32 L286 32 C306 32 324 48 340 80 C358 84 404 85 436 89 C454 92 461 100 461 116 L461 144 Z',
    glass:'M214 75 L219 54 C223 40 230 38 239 38 L284 38 C299 38 312 50 324 75 Z', B:262});
  if (id === 'cabrio') return Object.assign(base, {t:42, ty:88, nx:462, hy:86, rf:58, wx:344, fx:300, rx:200, tx:60, belt:84, doors:2, cab:1,
    path:'M42 144 L42 96 C42 88 48 86 60 86 L300 84 C320 85 336 86 346 87 C380 89 420 91 440 95 C456 98 462 106 462 120 L462 144 Z',
    glass:'M304 84 L322 56 L330 57 L346 86 Z', B:0});
  const p = SHAPE[id], {t, ty, tx, rx, rf, fx, wx, hy, nx} = p;
  const belt = (ty > hy - 12 ? Math.min(ty, hy) : hy) - 1;
  const path = `M${t} 144 L${t} ${ty + 10} Q${t} ${ty} ${t + 10} ${ty} L${tx} ${ty} C${tx + (rx - tx) * .5} ${ty - 1} ${rx - (rx - tx) * .35} ${rf + (ty - rf) * .12} ${rx} ${rf + 1} Q${(rx + fx) / 2} ${rf - 3} ${fx} ${rf + 1} C${fx + (wx - fx) * .35} ${rf + 2} ${wx - (wx - fx) * .3} ${hy - (hy - rf) * .35} ${wx} ${hy} C${wx + 26} ${hy + 2} ${nx - 70} ${hy + 5} ${nx - 16} ${hy + 11} C${nx - 4} ${hy + 14} ${nx} ${hy + 22} ${nx} ${hy + 34} L${nx} 144 Z`;
  const gx0 = tx + 8;
  const glass = `M${gx0} ${belt} C${gx0 + (rx - gx0) * .45} ${belt - (belt - rf) * .25} ${rx - (rx - gx0) * .1} ${rf + 8} ${rx + 10} ${rf + 8} L${fx - 8} ${rf + 8} C${fx + (wx - fx) * .3} ${rf + 9} ${wx - (wx - fx) * .3 - 10} ${belt - (belt - rf) * .3} ${wx - 12} ${belt} Z`;
  return Object.assign(base, p, {belt, path, glass, B: p.doors === 4 ? 246 : 0});
}
/* лицо диска: рисунок спиц, обод и ступица (центр cx,cy; радиус обода rr; цвет fin) */
function rimFace(id, cx, cy, rr, fin) {
  const fh = shade(fin, .38), fd = shade(fin, -.42), f = n => n.toFixed(1);
  const P = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  const poly = pts => pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ');
  const spoke = (a, r0, r1, w0, w1) => {
    const nx = -Math.sin(a), ny = Math.cos(a), p0 = P(a, r0 * rr), p1 = P(a, r1 * rr), h0 = w0 * rr / 2, h1 = w1 * rr / 2;
    return `<polygon points="${poly([[p0[0] + nx * h0, p0[1] + ny * h0], [p1[0] + nx * h1, p1[1] + ny * h1], [p1[0] - nx * h1, p1[1] - ny * h1], [p0[0] - nx * h0, p0[1] - ny * h0]])}" fill="${fin}" stroke="${fd}" stroke-width=".5" stroke-linejoin="round"/>`;
  };
  const line = (a0, r0, a1, r1, w, col) => { const p = P(a0, r0 * rr), q = P(a1, r1 * rr); return `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${col || fin}" stroke-width="${f(w * rr)}" stroke-linecap="round"/>`; };
  const N = (n, fn) => { let o = ''; for (let i = 0; i < n; i++) o += fn(i / n * Math.PI * 2 + .2, i); return o; };
  let o = '', hub = true;
  switch (id) {
    case 'stamp': {
      const st = shade(fin, -.28);
      o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .94)}" fill="${st}" stroke="${fd}" stroke-width=".6"/>`;
      o += N(5, a => `<circle cx="${f(P(a, rr * .6)[0])}" cy="${f(P(a, rr * .6)[1])}" r="${f(rr * .1)}" fill="#14161a"/>`);
      o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .34)}" fill="${shade(st, .18)}" stroke="${fd}" stroke-width=".6"/>`;
      o += N(5, a => `<circle cx="${f(P(a, rr * .2)[0])}" cy="${f(P(a, rr * .2)[1])}" r="${f(rr * .035)}" fill="${fd}"/>`);
      hub = false; break;
    }
    case 'aero': {
      o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .95)}" fill="${fin}" stroke="${fd}" stroke-width=".6"/>`;
      o += N(10, a => `<path d="M${f(P(a, rr * .8)[0])} ${f(P(a, rr * .8)[1])} A${f(rr * .8)} ${f(rr * .8)} 0 0 1 ${f(P(a + .3, rr * .8)[0])} ${f(P(a + .3, rr * .8)[1])}" stroke="#14161a" stroke-width="${f(rr * .06)}" stroke-linecap="round" fill="none"/>`);
      o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .62)}" fill="none" stroke="${fd}" stroke-width=".6" opacity=".7"/><circle cx="${cx}" cy="${cy}" r="${f(rr * .3)}" fill="${fh}" stroke="${fd}" stroke-width=".6"/>`;
      hub = false; break;
    }
    case 'cast10': o += N(10, a => spoke(a, .2, .95, .12, .2)); break;
    case 'cast5': o += N(5, a => spoke(a, .2, .95, .22, .5)); break;
    case 'twin': o += N(5, a => spoke(a - .15, .2, .95, .08, .16) + spoke(a + .15, .2, .95, .08, .16)); break;
    case 'mesh': o += N(16, a => line(a, .2, a + .55, .95, .045) + line(a, .2, a - .55, .95, .045)); break;
    case 'turbine': o += N(12, a => { const p = P(a, .2 * rr), q = P(a + .55, .95 * rr), c = P(a + .02, .62 * rr); return `<path d="M${f(p[0])} ${f(p[1])} Q${f(c[0])} ${f(c[1])} ${f(q[0])} ${f(q[1])}" stroke="${fin}" stroke-width="${f(rr * .14)}" stroke-linecap="round" fill="none"/>`; }); break;
    case 'star': o += N(7, a => spoke(a, .18, .97, .22, .05)); break;
    case 'flower': o += N(10, (a) => `<ellipse cx="${cx}" cy="${f(cy - rr * .6)}" rx="${f(rr * .13)}" ry="${f(rr * .33)}" fill="${fin}" stroke="${fd}" stroke-width=".5" transform="rotate(${f(a * 57.3)} ${cx} ${cy})"/>`); break;
    case 'forged': o += N(6, a => spoke(a, .18, .96, .22, .15) + line(a, .3, a, .88, .025, fd)); break;
    case 'wire': o += N(36, a => line(a, .18, a + .42, .96, .02) ) + N(36, a => line(a, .18, a - .42, .96, .02)); break;
    case 'lock': o += N(6, a => spoke(a, .2, .95, .24, .2)); break;
    default: o += N(10, a => spoke(a, .2, .95, .12, .2));
  }
  o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .965)}" fill="none" stroke="${fd}" stroke-width="${f(Math.max(.8, rr * .06))}" opacity=".55"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${f(rr)}" fill="none" stroke="${fh}" stroke-width="${f(Math.max(1.4, rr * .09))}"/>`;
  if (hub) o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .2)}" fill="${fh}" stroke="${fd}" stroke-width=".6"/>`;
  if (id === 'lock') o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .17)}" fill="#d4a94a" stroke="#6b4e12" stroke-width=".8"/>` + N(6, a => `<line x1="${f(P(a, rr * .1)[0])}" y1="${f(P(a, rr * .1)[1])}" x2="${f(P(a, rr * .17)[0])}" y2="${f(P(a, rr * .17)[1])}" stroke="#6b4e12" stroke-width=".8"/>`);
  else o += `<circle cx="${cx}" cy="${cy}" r="${f(rr * .09)}" fill="#2f3338"/>`;
  o += `<circle cx="${f(P(1.1, rr * .99)[0])}" cy="${f(P(1.1, rr * .99)[1])}" r="${f(Math.max(.9, rr * .04))}" fill="#9aa1a8"/>`;
  return o;
}
function rimIcon(id, fin) {
  const dark = '#0f1113';
  return `<svg viewBox="-34 -34 68 68" width="54" height="54" aria-hidden="true"><circle r="33" fill="${dark}"/><circle r="30.5" fill="#121416"/><circle r="26" fill="#9aa1a8"/>${rimFace(id, 0, 0, 30, fin)}</svg>`;
}
function wheelSVG(cx, R, s, look, driven) {
  const cy = 160 - R, rr = R * (.5 + (s.wheel - 14) * .025), fin = by(RIMC, s.rimc).c;
  const closed = s.rim === 'stamp' || s.rim === 'aero', org = `style="transform-origin:${cx}px ${cy}px"`;
  let o = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#0f1113"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${R - 1.4}" fill="none" stroke="#25282c" stroke-width="1.4"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${((R + rr) / 2).toFixed(1)}" fill="none" stroke="#1b1d20" stroke-width="${((R - rr) * .55).toFixed(1)}"/>`;
  o += `<circle cx="${cx}" cy="${cy}" r="${rr.toFixed(1)}" fill="#121416"/>`;
  const dc = look === 'ceramic' ? '#4b4c51' : look === 'slot' ? '#868d94' : look === 'drill' ? '#8f979e' : '#9aa1a8', dr = rr * .88;
  /* тормозной диск вращается вместе с колесом, суппорт стоит на месте */
  let disc = `<circle cx="${cx}" cy="${cy}" r="${R - .6}" fill="none" stroke="#1d2024" stroke-width="1.6" stroke-dasharray="2 5"/>`;
  disc += `<circle cx="${cx}" cy="${cy}" r="${dr.toFixed(1)}" fill="${dc}"/><circle cx="${cx}" cy="${cy}" r="${(dr * .55).toFixed(1)}" fill="#2a2d31"/>`;
  if (look === 'drill') for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; disc += `<circle cx="${(cx + Math.cos(a) * dr * .78).toFixed(1)}" cy="${(cy + Math.sin(a) * dr * .78).toFixed(1)}" r="${(dr * .05).toFixed(1)}" fill="#2a2d31"/>`; }
  if (look === 'slot') for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; disc += `<line x1="${(cx + Math.cos(a) * dr * .6).toFixed(1)}" y1="${(cy + Math.sin(a) * dr * .6).toFixed(1)}" x2="${(cx + Math.cos(a) * dr * .94).toFixed(1)}" y2="${(cy + Math.sin(a) * dr * .94).toFixed(1)}" stroke="#2a2d31" stroke-width="1.2"/>`; }
  o += `<g class="whl" ${org}>${disc}</g>`;
  if (!closed) {
    const cal = look === 'ceramic' ? '#e8b800' : look === 'plain' ? '#4a5056' : '#c8202a';
    o += `<path d="M${(cx + dr * .05).toFixed(1)} ${(cy - dr * .98).toFixed(1)} A${dr.toFixed(1)} ${dr.toFixed(1)} 0 0 1 ${(cx + dr * .62).toFixed(1)} ${(cy - dr * .74).toFixed(1)} L${(cx + dr * .48).toFixed(1)} ${(cy - dr * .5).toFixed(1)} A${(dr * .6).toFixed(1)} ${(dr * .6).toFixed(1)} 0 0 0 ${(cx + dr * .05).toFixed(1)} ${(cy - dr * .6).toFixed(1)} Z" fill="${cal}"/>`;
  }
  o += `<g class="whl" ${org}>${rimFace(s.rim, cx, cy, rr, fin)}</g>`;
  if (driven) o += `<circle cx="${cx}" cy="${cy}" r="${R + 4}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>`;
  return o;
}
/* крыша: люк, стекло, багажник, бокс, палатка, карбон */
function roofSVG(g, s, u) {
  const id = s.roof; if (id === 'none' || g.cab) return '';
  const a = g.pick ? 234 : g.rx, b = g.pick ? 288 : g.fx, rf = g.rf;
  const X = t => a + (b - a) * t, Yt = t => rf + 1 - 8 * t * (1 - t) * 1;
  const poly = (t0, t1, off) => { const p = []; for (let i = 0; i <= 10; i++) { const t = t0 + (t1 - t0) * i / 10; p.push(X(t).toFixed(1) + ' ' + (Yt(t) + off).toFixed(1)); } return 'M' + p.join(' L'); };
  const stroke = (d, w, c, op) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${op ? ` stroke-opacity="${op}"` : ''}/>`;
  const clip = inner => `<g clip-path="url(#cp${u})">${inner}</g>`;
  switch (id) {
    case 'sun': return clip(stroke(poly(.3, .62, 0), 4, '#0b0c0d') + stroke(poly(.33, .59, -.9), .9, '#9ec0d4', .8));
    case 'pano': return clip(stroke(poly(.1, .92, .6), 5.4, '#0b0c0d') + stroke(poly(.14, .88, -.6), 1, '#9ec0d4', .75));
    case 'glass': return clip(stroke(poly(.02, .98, 1.2), 8, '#16222c') + stroke(poly(.06, .94, -1.6), 1.1, '#9ec0d4', .8) + `<line x1="${X(.5).toFixed(1)}" y1="${(Yt(.5) - 3).toFixed(1)}" x2="${X(.5).toFixed(1)}" y2="${(Yt(.5) + 6).toFixed(1)}" stroke="#0b0c0d" stroke-width="1.2"/>`);
    case 'rack': {
      let o = stroke(poly(.06, .94, -3.8), 2, '#aab2b9');
      [.12, .5, .88].forEach(t => o += `<line x1="${X(t).toFixed(1)}" y1="${Yt(t).toFixed(1)}" x2="${X(t).toFixed(1)}" y2="${(Yt(t) - 3.6).toFixed(1)}" stroke="#8a929a" stroke-width="1.6"/>`);
      [.3, .7].forEach(t => o += `<rect x="${(X(t) - 1.4).toFixed(1)}" y="${(Yt(t) - 7).toFixed(1)}" width="2.8" height="3.4" rx="1" fill="#2a2d31"/>`);
      return o;
    }
    case 'box': {
      const d = `M${X(.1).toFixed(1)} ${(Yt(.1) - 3.6).toFixed(1)} C${X(.14).toFixed(1)} ${(Yt(.14) - 22).toFixed(1)} ${X(.84).toFixed(1)} ${(Yt(.84) - 23).toFixed(1)} ${X(.93).toFixed(1)} ${(Yt(.93) - 3.6).toFixed(1)} Z`;
      return stroke(poly(.1, .93, -3.4), 2, '#8a929a') + [.2, .8].map(t => `<line x1="${X(t).toFixed(1)}" y1="${Yt(t).toFixed(1)}" x2="${X(t).toFixed(1)}" y2="${(Yt(t) - 3.6).toFixed(1)}" stroke="#8a929a" stroke-width="1.6"/>`).join('') +
        `<path d="${d}" fill="#2b2f34" stroke="#0d0e10" stroke-width="1"/><path d="M${X(.18).toFixed(1)} ${(Yt(.18) - 12).toFixed(1)} Q${X(.5).toFixed(1)} ${(Yt(.5) - 17).toFixed(1)} ${X(.82).toFixed(1)} ${(Yt(.82) - 12).toFixed(1)}" stroke="#fff" stroke-opacity=".28" stroke-width="1.2" fill="none"/>`;
    }
    case 'tent': {
      const y = t => Yt(t) - 4;
      return stroke(poly(.06, .96, -3.6), 2, '#aab2b9') + `<polygon points="${X(.1).toFixed(1)},${y(.1).toFixed(1)} ${X(.26).toFixed(1)},${(y(.26) - 17).toFixed(1)} ${X(.74).toFixed(1)},${(y(.74) - 17).toFixed(1)} ${X(.94).toFixed(1)},${y(.94).toFixed(1)}" fill="#5b6b46" stroke="#2f3a24" stroke-width="1" stroke-linejoin="round"/><path d="M${X(.26).toFixed(1)} ${(y(.26) - 17).toFixed(1)} L${X(.5).toFixed(1)} ${(y(.5) - 4).toFixed(1)} L${X(.74).toFixed(1)} ${(y(.74) - 17).toFixed(1)}" stroke="#2f3a24" stroke-width=".8" fill="none"/>`;
    }
    case 'carbon': return clip(`<rect x="${a - 10}" y="${rf - 9}" width="${b - a + 20}" height="${(17.4).toFixed(1)}" fill="url(#cw${u})"/>`);
    case 'black': return clip(`<rect x="${a - 10}" y="${rf - 9}" width="${b - a + 20}" height="${(17.4).toFixed(1)}" fill="#0b0c0d"/><rect x="${a - 10}" y="${rf - 3}" width="${b - a + 20}" height="1.2" fill="#fff" opacity=".2"/>`);
  }
  return '';
}
function aeroSVG(id, g) {
  const t = g.t, y = Math.min(g.ty, 100) - 1, nx = g.nx;
  const front = `<path d="M${nx - 74} 141 L${nx + 5} 141 L${nx + 6} 148 L${nx - 40} 148 Z" fill="#0d0e10"/>`;
  if (id === 'lip') return `<path d="M${t - 3} ${y + 3} L${t + 22} ${y - 1} L${t + 24} ${y + 2} Z" fill="#0d0e10"/>`;
  if (id === 'kit') return `<path d="M${t - 5} ${y - 12} L${t + 34} ${y - 13} L${t + 34} ${y - 10} L${t - 5} ${y - 7} Z" fill="#0d0e10"/><rect x="${t + 6}" y="${y - 10}" width="3" height="11" fill="#0d0e10"/>${front}<rect x="156" y="139" width="170" height="6" rx="3" fill="#0d0e10"/>`;
  if (id === 'act') return `<path d="M${t + 2} ${y - 6} L${t + 44} ${y - 14} L${t + 46} ${y - 11} L${t + 6} ${y - 2} Z" fill="#0d0e10"/><rect x="${t + 22}" y="${y - 10}" width="3" height="10" fill="#222"/>${front}`;
  if (id === 'race') return `<rect x="${t + 14}" y="${y - 6}" width="4" height="12" fill="#222"/><rect x="${t + 54}" y="${y - 6}" width="4" height="12" fill="#222"/><path d="M${t - 6} ${y - 18} L${t + 76} ${y - 20} L${t + 76} ${y - 14} L${t - 6} ${y - 12} Z" fill="#0d0e10"/>${front}<rect x="156" y="139" width="170" height="6" rx="3" fill="#0d0e10"/>`;
  return '';
}
function xraySVG(s, c, geo, R) {
  const pt = s.pt, cyW = 160 - R, fx = 372, rx = 128, mid = s.body === 'super';
  const driven = s.drive === 'fwd' ? [fx] : s.drive === 'rwd' ? [rx] : [fx, rx];
  const box = (x, y, w, h, col, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${col}" opacity=".95"/><text x="${x + w / 2}" y="${y + h / 2 + 3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="IBM Plex Sans, sans-serif">${label}</text>`;
  let o = '', parts = [];
  const ex = mid ? 190 : 335, ey = mid ? 100 : 90;
  const eng = (col, lbl) => { o += box(ex, ey, mid ? 70 : 82, 28, col, lbl); o += box(mid ? 262 : 298, ey + 4, mid ? 30 : 32, 20, '#6b7279', 'КП'); };
  const line = (x1, y1, x2, y2) => o += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e9edf0" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>`;
  const motor = x => { o += `<circle cx="${x}" cy="${cyW}" r="9" fill="var(--c-eng)"/><text x="${x}" y="${cyW + 3}" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">М</text>`; };
  if (pt === 'bev') {
    const battW = Math.min(230, 70 + c.battKwh * 1.3);
    o += box(150, 128, battW, 14, 'var(--c-batt)', 'АКБ ' + s.kwh + ' кВт·ч'); parts = ['eng:Электромоторы', 'batt:Батарея'];
    const m = motorsOf(s); (m >= 3 ? [fx, rx] : driven).forEach(motor); line(fx, cyW, rx, cyW);
  } else {
    const isF = pt === 'fcev' && !/ДВС/.test(c.e.name);
    eng(isF ? 'var(--c-h2)' : 'var(--c-eng)', isF ? 'ЭЛЕМЕНТ' : 'ДВС'); parts.push('eng:' + (isF ? 'Топливный элемент и мотор' : 'Двигатель и коробка'));
    if (s.drive !== 'fwd') { line(mid ? 190 : 298, cyW - 4, rx, cyW - 4); o += `<circle cx="${rx}" cy="${cyW}" r="6" fill="#e9edf0"/>`; }
    if (s.drive !== 'rwd') { line(mid ? 290 : 330, cyW - 6, fx, cyW - 6); o += `<circle cx="${fx}" cy="${cyW}" r="6" fill="#e9edf0"/>`; }
    if (pt === 'fcev') { o += `<rect x="150" y="112" width="86" height="24" rx="12" fill="var(--c-h2)" opacity=".95"/><text x="193" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">H₂ ${c.h2.toFixed(1)} кг</text>`; parts.push('h2:Водородный бак'); }
    else { o += box(150, 116, 64, 18, 'var(--c-fuel)', pt === 'gas' ? 'Метан' : 'Бак'); parts.push('fuel:' + (pt === 'gas' ? 'Газовые баллоны' : 'Топливный бак')); }
    if (pt === 'hev' || (pt === 'fcev' && !/ДВС/.test(c.e.name))) { o += box(224, 126, 44, 12, 'var(--c-batt)', 'АКБ'); parts.push('batt:Небольшая батарея'); }
    if (pt === 'phev') { o += box(218, 128, 110, 13, 'var(--c-batt)', 'АКБ ' + c.battKwh + ' кВт·ч'); parts.push('batt:Тяговая батарея'); }
  }
  return {svg:o, driven, parts};
}
/* cfg → строка SVG. o.xray — силовая схема, o.id — суффикс id, o.parts — вернуть и список деталей */
function carSVG(s, o) {
  o = o || {}; const u = o.id || 'm', b = by(BODY, s.body), g = bodyGeometry(s.body), ride = b.ride;
  const R = 26 + (s.wheel - 14) * .9, br = by(BRAKE, s.brake), c = o.calc || compute(s);
  const col = s.color, dark = shade(col, -.42), hi = shade(col, .3), mid = shade(col, -.06), low = shade(col, -.3);
  const fx = 372, rx = 128, cy = 160 - R;
  const driven = s.drive === 'fwd' ? [fx] : s.drive === 'rwd' ? [rx] : [fx, rx];
  const belt = g.belt, nx = g.nx, hy = g.hy, t = g.t;
  let svg = `<svg viewBox="0 0 500 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Макет: ${b.name}"><defs>
<linearGradient id="bg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".38" stop-color="${mid}"/><stop offset=".78" stop-color="${low}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
<linearGradient id="gl${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".04"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
<linearGradient id="gw${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ec0d4"/><stop offset=".55" stop-color="#34495a"/><stop offset="1" stop-color="#16212b"/></linearGradient>
<linearGradient id="hl${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe4ff"/><stop offset="1" stop-color="#fffbe6"/></linearGradient>
<filter id="bl${u}" x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation="3.5"/></filter>
<pattern id="cw${u}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="4" fill="#15171a"/><rect width="2" height="2" fill="#2a2e34"/><rect x="2" y="2" width="2" height="2" fill="#2a2e34"/></pattern>
<clipPath id="cp${u}"><path d="${g.path}"/></clipPath></defs>`;
  /* фон: облака, дорога с движущейся разметкой, тень */
  let cl = ''; for (let k = 0; k < 3; k++) { const o = k * 250; cl += `<ellipse cx="${o + 30}" cy="28" rx="24" ry="6.5"/><ellipse cx="${o + 44}" cy="23" rx="14" ry="6"/><ellipse cx="${o + 150}" cy="46" rx="18" ry="5"/><ellipse cx="${o + 162}" cy="42" rx="10" ry="4.6"/><ellipse cx="${o + 215}" cy="18" rx="13" ry="3.8"/>`; }
  svg += `<g class="far" style="fill:var(--line)" opacity=".6">${cl}</g>`;
  svg += `<rect x="0" y="160" width="500" height="16" fill="#2a2e33"/><rect x="0" y="160" width="500" height="1.3" fill="#5a6168"/><line class="road" x1="-110" y1="169.5" x2="610" y2="169.5" stroke="#aeb4ba" stroke-width="1.8" stroke-dasharray="60 50"/>`;
  svg += `<ellipse cx="250" cy="162" rx="212" ry="6.5" fill="#000" opacity=".38" filter="url(#bl${u})"/>`;
  const op = o.xray ? ' opacity=".32"' : '';
  svg += `<g transform="translate(0 ${-ride})"><g class="bob"><g${op}>`;
  svg += `<path d="${g.path}" fill="url(#bg${u})"/><path d="${g.path}" fill="url(#gl${u})"/><path d="${g.path}" fill="none" stroke="${dark}" stroke-width="1.2" stroke-linejoin="round"/>`;
  /* сам кузов: линия плеча, пороги, стёкла */
  svg += `<g clip-path="url(#cp${u})"><path d="M${t + 12} ${belt + 7} L${nx - 44} ${hy + 10}" stroke="#fff" stroke-opacity=".38" stroke-width="1.3" fill="none"/><path d="M${t + 12} ${belt + 9} L${nx - 44} ${hy + 12}" stroke="#000" stroke-opacity=".16" stroke-width="1.3" fill="none"/><rect x="${t}" y="134" width="${nx - t}" height="10" fill="#0d0e10" opacity=".55"/><rect x="${t}" y="133" width="${nx - t}" height="1.3" fill="#fff" opacity=".18"/></g>`;
  svg += `<path d="${g.glass}" fill="url(#gw${u})" stroke="#0b0c0d" stroke-width="1.4" stroke-linejoin="round"/>`;
  if (!g.cab) svg += `<path d="${g.glass}" fill="#fff" opacity=".07" clip-path="url(#cp${u})"/>`;
  if (g.B) svg += `<line x1="${g.B}" y1="${belt}" x2="${g.B}" y2="${g.rf + 8}" stroke="#0b0c0d" stroke-width="4.5"/>`;
  /* стыки дверей и ручки */
  const lines = g.doors === 4 ? [g.doorsF, g.B, 172] : [g.doorsF, 200];
  if (g.cab) { svg += `<rect x="196" y="66" width="18" height="18" rx="5" fill="#16191d"/><rect x="246" y="66" width="18" height="18" rx="5" fill="#16191d"/><path d="M304 84 L322 56 L330 57 L346 86" fill="none" stroke="#0b0c0d" stroke-width="2.6" stroke-linejoin="round"/>`; }
  lines.forEach(x => svg += `<path d="M${x} ${belt + 4} L${x} 134" stroke="#000" stroke-opacity=".5" stroke-width="1"/>`);
  (g.doors === 4 ? [g.B + 10, 184] : [212]).forEach(x => svg += `<rect x="${x}" y="${belt + 6}" width="12" height="3.2" rx="1.6" fill="${hi}" stroke="${dark}" stroke-width=".6"/>`);
  if (g.rails) svg += `<path d="M${g.rx + 12} ${g.rf - 1.5} Q${(g.rx + g.fx) / 2} ${g.rf - 5} ${g.fx - 12} ${g.rf - .5}" stroke="#aab2b9" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  if (g.pick) svg += `<path d="M58 82 L192 82" stroke="#000" stroke-opacity=".35" stroke-width="1.2"/><path d="M70 79 L70 134" stroke="#000" stroke-opacity=".3" stroke-width="1"/>`;
  if (s.body === 'super') svg += `<path d="M232 120 L276 114 L282 134 L238 138 Z" fill="#0d0e10" opacity=".85"/><path d="M238 124 L274 119 M239 129 L278 124" stroke="#3a3f45" stroke-width="1"/>`;
  svg += roofSVG(g, s, u);
  /* зеркало */
  const mx = g.wx - 34, my = belt - 2;
  svg += `<path d="M${mx} ${my} L${mx + 14} ${my - 1} Q${mx + 19} ${my + 3} ${mx + 13} ${my + 8} L${mx + 2} ${my + 8} Z" fill="${mid}" stroke="${dark}" stroke-width=".9"/>`;
  /* фары и бамперы */
  svg += `<path d="M${nx - 46} ${hy + 5} C${nx - 32} ${hy + 3} ${nx - 12} ${hy + 6} ${nx - 3} ${hy + 12} L${nx - 5} ${hy + 18} C${nx - 18} ${hy + 14} ${nx - 32} ${hy + 12} ${nx - 46} ${hy + 11} Z" fill="url(#hl${u})" stroke="#0b0c0d" stroke-width="1"/><path d="M${nx - 42} ${hy + 8} C${nx - 28} ${hy + 6.5} ${nx - 14} ${hy + 9} ${nx - 6} ${hy + 13.5}" stroke="#fff" stroke-width="1.4" fill="none"/>`;
  svg += `<rect x="${nx - 38}" y="${hy + 23}" width="35" height="${Math.min(13, 141 - hy - 27)}" rx="3" fill="#0d0e10"/><path d="M${nx - 36} ${hy + 27} H${nx - 5} M${nx - 36} ${hy + 31} H${nx - 5}" stroke="#30353b" stroke-width="1"/>`;
  const tallTail = g.ty < 80, ly = tallTail ? g.ty + 6 : g.ty + 2;
  svg += `<rect x="${t - .5}" y="${ly}" width="5" height="${tallTail ? 32 : 13}" rx="2" fill="#c5232b"/><rect x="${t - .5}" y="${ly}" width="${tallTail ? 5 : 18}" height="4" rx="2" fill="#e5383f"/>`;
  svg += `<rect x="${t - 1}" y="128" width="7" height="12" rx="2" fill="#1a1c1f"/>`;
  /* арки колёс */
  svg += `<g clip-path="url(#cp${u})"><circle cx="${fx}" cy="${cy + ride}" r="${R + 6}" fill="#07080a"/><circle cx="${rx}" cy="${cy + ride}" r="${R + 6}" fill="#07080a"/></g>`;
  svg += `<circle cx="${fx}" cy="${cy + ride}" r="${R + 6}" fill="none" stroke="${dark}" stroke-width="1.6" clip-path="url(#cp${u})"/><circle cx="${rx}" cy="${cy + ride}" r="${R + 6}" fill="none" stroke="${dark}" stroke-width="1.6" clip-path="url(#cp${u})"/>`;
  svg += aeroSVG(s.aero, g) + `</g></g></g>`;
  svg += wheelSVG(fx, R, s, br.look, !!o.xray && driven.includes(fx)) + wheelSVG(rx, R, s, br.look, !!o.xray && driven.includes(rx));
  svg += `<g class="spd" style="stroke:var(--ink)" stroke-width="1.4" stroke-linecap="round" fill="none"><line x1="6" y1="98" x2="30" y2="98"/><line class="d2" x1="2" y1="112" x2="34" y2="112"/><line class="d3" x1="8" y1="126" x2="32" y2="126"/></g>`;
  let parts = [];
  if (o.xray) { const x = xraySVG(s, c, g, R); svg += `<g transform="translate(0 ${-ride * .4})">${x.svg}</g>`; parts = x.parts; }
  svg += `</svg>`;
  return o.parts ? {svg, parts} : svg;
}

/* ===== ИНТЕРФЕЙС ===== */
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const FAV_KEY = 'carconstructor.favs.v1';
let memFavs = [];
const REGION_KEY = 'carconstructor.region';
const reduceMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const U = {q:'', sort:'sub', xray:false, view:'build', favSort:'new', step:0, done:new Set(), busy:false, region:'moscow', go:!reduceMotion()};
const STEPS = ['Кузов','Цвет и крыша','Силовая установка','Двигатель','Передача','Привод','Колёса и диски','Тормоза','Аэродинамика','Итог'];
const NSEL = 9, SUM = 9, ENGSTEP = 3;
function defaultState() {
  const s = {body:'sedan', mat:'steel', color:'#3A4046', roof:'none', pt:'ice', eng:'', tr:'a8', drive:'rwd', wheel:18, rim:'cast10', rimc:'silver', tire:'allr', brake:'vent', abs:'on', aero:'std', kwh:75, chem:'nmc'};
  s.eng = ENG.find(e => e.name === '2.0 R4 турбо').id;
  return fix(s);
}
let S = defaultState();

function loadFavs() { try { const v = JSON.parse(localStorage.getItem(FAV_KEY)); if (Array.isArray(v)) return v; } catch (e) {} return memFavs; }
function saveFavs(a) { memFavs = a; try { localStorage.setItem(FAV_KEY, JSON.stringify(a)); } catch (e) {} }
const cfgKey = s => { const t = fix(Object.assign({}, s)); return JSON.stringify([t.body, t.mat, t.color, t.roof, t.pt, t.eng, t.tr, t.drive, t.wheel, t.rim, t.rimc, t.tire, t.brake, t.abs, t.aero, t.pt === 'bev' ? [t.kwh, t.chem] : t.pt === 'gas' ? t.gasv : t.pt === 'fcev' ? t.h2 : [t.tank, t.pt === 'phev' ? t.pb : t.pt === 'hev' ? t.hb : 0]]); };
function autoName(s, c) { return c.b.name + ' · ' + c.e.name + ' · ' + Math.round(c.hp) + ' л.с.'; }
function snap(s, c) { return {hp:Math.round(c.hp), t100:c.t100, vmax:Math.round(c.vmax), price:c.price, mass:Math.round(c.mass), cons:c.cons, unit:unitOf(s.pt), cls:c.cls}; }

function chips(el, items, cur, key, cls) {
  el.innerHTML = items.map(i => `<button type="button" class="chip ${cls || ''}" data-act="set" data-k="${key}" data-v="${esc(i.id)}" aria-pressed="${String(i.id) === String(cur)}" ${i.block ? 'disabled' : ''}>${i.icon ? `<i class="ic">${i.icon}</i>` : ''}<b>${esc(i.label)}</b>${i.sub ? `<span>${esc(i.sub)}</span>` : ''}${i.block ? `<em>${esc(i.block)}</em>` : ''}</button>`).join('');
}
function tile(label, val, sub, frac, tone) {
  return `<div class="tile ${tone || ''}"><span class="tl">${label}</span><span class="tv">${val}</span><span class="ts">${sub || '&nbsp;'}</span><i class="bar"><u style="width:${Math.max(3, Math.min(100, frac * 100))}%"></u></i></div>`;
}
function renderEngines() {
  const box = $('engList'), top = box.scrollTop, q = U.q.trim().toLowerCase();
  let list = ENG.filter(e => e.pt === S.pt && (!q || (e.name + ' ' + e.sub).toLowerCase().includes(q)));
  const total = ENG.filter(e => e.pt === S.pt).length;
  const so = {hp:(a, b) => b.hp - a.hp, hpa:(a, b) => a.hp - b.hp, cons:(a, b) => a.cons - b.cons, price:(a, b) => a.price - b.price, nm:(a, b) => b.nm - a.nm};
  if (U.sort !== 'sub') list = list.slice().sort(so[U.sort]);
  let html = '', last = '';
  list.forEach(e => {
    if (U.sort === 'sub' && e.sub !== last) { html += `<div class="eh">${esc(e.sub)}</div>`; last = e.sub; }
    const blk = engBlock(e, S), sel = e.id === S.eng;
    const meta = (e.cc ? fmt(e.cc) + ' см³ · ' : '') + fmt(e.nm) + ' Нм · ' + fmt(e.kg) + ' кг' + (e.batt ? ' · АКБ ' + e.batt + ' кВт·ч' : '');
    html += `<button type="button" class="eng" data-act="set" data-k="eng" data-v="${e.id}" aria-pressed="${sel}" ${blk ? 'disabled' : ''}><span class="en">${esc(e.name)}<small>${meta}</small>${blk ? `<em>${blk}</em>` : ''}</span><span class="ehp">${fmt(e.hp)}<small>л.с.</small></span></button>`;
  });
  box.innerHTML = html || '<p class="empty">Ничего не найдено. Измените запрос.</p>';
  box.scrollTop = top;
  $('engCount').textContent = 'Показано ' + list.length + ' из ' + total + ' для типа «' + by(PT, S.pt).name + '»';
  scrollEngToSel();
}
function scrollEngToSel() {
  if (U.step !== ENGSTEP || !U.focusSel) return;
  const box = $('engList'), sel = box.querySelector('[aria-pressed="true"]');
  if (sel) { box.scrollTop = Math.max(0, sel.offsetTop - box.offsetTop - 80); U.focusSel = false; }
}
function renderCurve(c) {
  const host = $('curve');
  if (!c.t100 || c.vmax < 105) { host.innerHTML = '<p class="empty">До 100 км/ч не разгоняется.</p>'; return; }
  const W = 360, H = 182, L = 40, Rr = 14, T = 18, B = 30, vm = c.vmax, tau = c.tau;
  const vEnd = Math.min(vm * .985, 330), tRaw = -tau * Math.log(1 - vEnd / vm);
  const pickStep = (max, list, n) => list.find(s => max / s <= n) || list[list.length - 1];
  const tStep = pickStep(tRaw, [1, 2, 5, 10, 20, 30], 6), tMax = Math.ceil(tRaw / tStep) * tStep;
  const vStep = pickStep(vm, [25, 50, 100], 5), vMax = Math.ceil(vm * 1.03 / vStep) * vStep;
  const v = t => vm * (1 - Math.exp(-t / tau));
  const X = t => L + t / tMax * (W - L - Rr), Y = vv => T + (1 - vv / vMax) * (H - T - B);
  const pts = []; for (let i = 0; i <= 80; i++) { const t = tRaw * i / 80; pts.push([X(t), Y(v(t))]); }
  const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  const area = d + ` L${X(tRaw).toFixed(1)} ${Y(0).toFixed(1)} L${X(0).toFixed(1)} ${Y(0).toFixed(1)} Z`;
  let g = '';
  for (let vv = 0; vv <= vMax; vv += vStep) g += `<line class="cgrid" x1="${L}" x2="${W - Rr}" y1="${Y(vv).toFixed(1)}" y2="${Y(vv).toFixed(1)}"/><text class="cax" x="${L - 6}" y="${(Y(vv) + 3.5).toFixed(1)}" text-anchor="end">${vv}</text>`;
  for (let t = 0; t <= tMax + 1e-9; t += tStep) g += `<line class="cgrid v" x1="${X(t).toFixed(1)}" x2="${X(t).toFixed(1)}" y1="${T}" y2="${Y(0).toFixed(1)}"/><text class="cax" x="${X(t).toFixed(1)}" y="${H - 14}" text-anchor="middle">${t}</text>`;
  g += `<text class="cax" x="${L - 6}" y="${T - 7}" text-anchor="end">км/ч</text><text class="cax" x="${W - Rr}" y="${H - 2}" text-anchor="end">секунды</text>`;
  if (vm <= vMax) g += `<line class="cvm" x1="${L}" x2="${W - Rr}" y1="${Y(vm).toFixed(1)}" y2="${Y(vm).toFixed(1)}"/><text class="cax" x="${W - Rr - 2}" y="${(Y(vm) - 4).toFixed(1)}" text-anchor="end">предел ${Math.round(vm)}</text>`;
  const pill = (x, y, label) => { const tw = label.length * 6 + 14, px = Math.min(Math.max(x, L + 2), W - Rr - tw); return `<rect class="cpill" x="${px.toFixed(1)}" y="${y.toFixed(1)}" width="${tw}" height="18" rx="9"/><text class="cpt" x="${(px + tw / 2).toFixed(1)}" y="${(y + 12.5).toFixed(1)}" text-anchor="middle">${label}</text>`; };
  const mk = (t, vv, label, below) => {
    const x = X(t), y = Y(vv), tw = label.length * 6 + 14;
    return `<line class="clead" x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${Y(0).toFixed(1)}"/><line class="clead" x1="${L}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/><circle class="cdot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6"/>` + pill(below ? x + 9 : x - 9 - tw, below ? y + 9 : y - 27, label);
  };
  let marks = mk(c.t100, 100, '0–100 · ' + fmt(c.t100, 1) + ' с', true);
  if (c.t200) marks += mk(c.t200, 200, '0–200 · ' + fmt(c.t200, 1) + ' с', false);
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="График разгона: скорость в км/ч по секундам">
<defs><linearGradient id="cgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".3"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
${g}<path class="carea" d="${area}" fill="url(#cgr)"/><path class="cline" pathLength="1" d="${d}"/>${marks}
<g class="chov" style="display:none"><line id="chl" y1="${T}" y2="${Y(0).toFixed(1)}"/><circle class="cdot" id="chd" r="4"/><rect class="cpill" id="chr" height="18" rx="9"/><text class="cpt" id="cht" text-anchor="middle"></text></g></svg>`;
  const svg = host.querySelector('svg'), hov = svg.querySelector('.chov');
  const move = e => {
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W;
    const t = Math.max(0, Math.min(tRaw, (x - L) / (W - L - Rr) * tMax)), vv = v(t), px = X(t), py = Y(vv);
    const label = fmt(t, 1) + ' с · ' + Math.round(vv) + ' км/ч', tw = label.length * 6 + 14, rx = Math.min(Math.max(px - tw / 2, L), W - Rr - tw), ry = Math.max(1, py - 30);
    hov.style.display = '';
    svg.querySelector('#chl').setAttribute('x1', px); svg.querySelector('#chl').setAttribute('x2', px);
    svg.querySelector('#chd').setAttribute('cx', px); svg.querySelector('#chd').setAttribute('cy', py);
    const rc = svg.querySelector('#chr'); rc.setAttribute('x', rx); rc.setAttribute('y', ry); rc.setAttribute('width', tw);
    const tx = svg.querySelector('#cht'); tx.setAttribute('x', rx + tw / 2); tx.setAttribute('y', ry + 12.5); tx.textContent = label;
  };
  svg.addEventListener('pointermove', move); svg.addEventListener('pointerdown', move);
  svg.addEventListener('pointerleave', () => { hov.style.display = 'none'; });
}
function energyTile(c) {
  const pt = S.pt;
  if (pt === 'bev') return tile('Батарея', fmt(S.kwh) + '<small> кВт·ч</small>', by(CHEM, S.chem).name + ' · ' + fmt(c.battKg) + ' кг', S.kwh / 160);
  if (pt === 'phev') return tile('Бак и батарея', fmt(S.tank) + '<small> л</small>', '+ батарея ' + fmt(S.pb) + ' кВт·ч', S.tank / 140);
  if (pt === 'hev') return tile('Топливный бак', fmt(S.tank) + '<small> л</small>', 'батарея ' + fmt(S.hb, 1) + ' кВт·ч', S.tank / 140);
  if (pt === 'gas') return tile('Газовые баллоны', fmt(S.gasv) + '<small> м³</small>', 'метан CNG', S.gasv / 50);
  if (pt === 'fcev') return tile('Водородные баки', fmt(S.h2) + '<small> кг</small>', 'водород, 700 бар', S.h2 / 8);
  return tile('Топливный бак', fmt(S.tank) + '<small> л</small>', pt === 'diesel' ? 'дизельное топливо' : 'бензин', S.tank / 140);
}
function renderTax(c) {
  const t = taxCalc(c, S, U.region), br = t.R.br, rt = x => fmt(x, x % 1 ? 1 : 0) + ' ₽';
  const rows = br.map((b, i) => `<tr class="${i === t.i ? 'on' : 'off'}"><td>${taxLabel(i, br)}</td><td class="n">${rt(b[1])}</td><td class="n">${i === t.i ? (t.free ? '0 ₽' : rub(t.base * t.coef)) : '—'}</td></tr>`).join('');
  let sum;
  if (t.free) sum = `<b>0 ₽ в год</b><span>Электромобили в этом регионе освобождены от налога.</span>`;
  else sum = `<b>${rub(t.total)} в год</b><span>${fmt(t.hp)} л.с. × ${rt(t.rate)} за 1 л.с. = ${rub(t.base)}</span>` + (t.coef > 1 ? `<span>Повышающий коэффициент ${t.coef}: для автомобилей дороже 10 млн ₽, которые есть в перечне Минпромторга.</span>` : '');
  const extra = S.pt === 'hev' || S.pt === 'phev' ? 'У гибридов налог считают по правилам ОТТС. Здесь взята суммарная мощность системы.' : S.pt === 'fcev' ? 'Водородные автомобили считаются по мощности. Льготу уточняйте в своём регионе.' : '';
  $('taxBox').innerHTML = `<div class="taxwrap"><table class="taxtab"><thead><tr><th>Мощность, л.с.</th><th class="n">Ставка за 1 л.с.</th><th class="n">Налог за год</th></tr></thead><tbody>${rows}</tbody></table></div><p class="taxsum">${sum}<small>${t.R.note} ${extra}</small></p>`;
}
function renderStats(c) {
  const pt = S.pt, u = unitOf(pt), t = taxCalc(c, S, U.region);
  const tiles = [
    tile('Мощность', fmt(c.hp) + '<small> л.с.</small>', fmt(c.hp * .7355) + ' кВт · на колёсах ' + fmt(c.hpW), c.hp / 1500),
    tile('Крутящий момент', fmt(c.nmTot) + '<small> Нм</small>', c.nm > 1 ? c.nm + ' мотора' : 'на валу', c.nmTot / 2500),
    tile('Масса', fmt(c.mass) + '<small> кг</small>', fmt(c.r, 1) + ' кг на л.с.', 1 - (c.mass - 700) / 2400),
    tile('0–100 км/ч', c.t100 ? fmt(c.t100, 1) + '<small> с</small>' : '—', c.t200 ? '0–200: ' + fmt(c.t200, 1) + ' с' : '0–200: недоступно', c.t100 ? 1 - (c.t100 - 1.8) / 12 : 0),
    tile('Макс. скорость', fmt(c.vmax) + '<small> км/ч</small>', c.capped ? 'ограничена передачами' : 'по мощности и аэродинамике', c.vmax / 430),
    tile('Расход', fmt(c.cons, pt === 'fcev' ? 2 : 1) + '<small> ' + u.replace('/100 км', '') + '/100</small>', pt === 'bev' ? 'электричество' : pt === 'fcev' ? 'водород' : pt === 'gas' ? 'метан' : pt === 'diesel' ? 'дизель' : 'бензин', 1 - c.cons / (pt === 'bev' ? 35 : pt === 'fcev' ? 3 : 26)),
    tile('Запас хода', fmt(c.range) + '<small> км</small>', c.evRange ? '+ ' + fmt(c.evRange) + ' км на электротяге' : pt === 'bev' ? 'батарея ' + c.battKwh + ' кВт·ч' : 'на полном запасе', c.range / 1000),
    tile('Торможение 100→0', fmt(c.d100, 1) + '<small> м</small>', (c.abs.id === 'on' ? 'с ABS' : 'без ABS') + ' · ' + fmt(c.tb, 1) + ' с', 1 - (c.d100 - 29) / 25),
    energyTile(c),
    tile('Налог в год', t.free ? '0<small> ₽</small>' : fmt(t.total) + '<small> ₽</small>', t.free ? 'электромобиль освобождён' : 'ставка ' + fmt(t.rate, t.rate % 1 ? 1 : 0) + ' ₽ за л.с.', t.free ? 0 : 1 - t.total / 250000)
  ];
  $('stats').innerHTML = tiles.join('');
  renderTax(c);
}
function syncGo() { $('car').classList.toggle('go', U.go); const b = $('goBtn'); b.setAttribute('aria-pressed', U.go); b.textContent = U.go ? 'Остановить' : 'Поехали'; }
function renderStage() {
  const c = compute(S), fav = loadFavs().some(f => cfgKey(f.cfg) === cfgKey(S));
  const r = carSVG(S, {xray:U.xray, parts:true, calc:c, id:'main'});
  $('car').innerHTML = r.svg;
  { const Rw = 26 + (S.wheel - 14) * .9, spin = Math.max(.3, Math.min(.8, .7 - (c.vmax - 100) / 900)), car = $('car');
    car.style.setProperty('--spin', spin.toFixed(2) + 's'); car.style.setProperty('--road', (spin * 110 / (2 * Math.PI * Rw)).toFixed(3) + 's'); syncGo(); }
  $('legend').hidden = !U.xray;
  const L = {eng:'--c-eng', batt:'--c-batt', fuel:'--c-fuel', h2:'--c-h2'};
  $('legend').innerHTML = r.parts.map(p => { const [k, t] = p.split(':'); return `<li><i style="background:var(${L[k]})"></i>${t}</li>`; }).join('') + '<li><i class="dash"></i>Ведущие колёса</li>';
  $('xrayBtn').setAttribute('aria-pressed', U.xray);
  $('carName').textContent = c.b.name + ' · ' + c.e.name;
  $('carSub').textContent = by(PT, S.pt).name + ' · ' + c.tr.name + ' · ' + c.dr.name + ' · ' + S.wheel + '″';
  $('cls').textContent = c.cls; $('score').textContent = Math.round(c.score);
  $('price').textContent = money(c.price);
  $('quick').textContent = fmt(c.hp) + ' л.с. · 0–100: ' + (c.t100 ? fmt(c.t100, 1) + ' с' : '—');
  const fb = $('favBtn'); fb.setAttribute('aria-pressed', fav); fb.querySelector('span').textContent = fav ? 'В избранном' : 'В избранное';
  renderStats(c); renderCurve(c);
  $('notes').innerHTML = c.notes.map(n => `<li class="n-${n[0]}"><i></i>${esc(n[1])}</li>`).join('') || '<li class="n-ok"><i></i>Сборка сбалансирована, замечаний нет.</li>';
  document.title = 'Карконструктор';
}
function renderOptions() {
  const pt = S.pt, curTr = by(TR, S.tr);
  chips($('o-body'), BODY.map(b => ({id:b.id, label:b.name, sub:b.seats + ' мест'})), S.body, 'body');
  chips($('o-mat'), MAT.map(m => ({id:m.id, label:m.name, sub:m.sub})), S.mat, 'mat');
  $('o-color').innerHTML = COLORS.map(c => `<button type="button" class="sw" data-act="set" data-k="color" data-v="${c[1]}" style="background:${c[1]}" title="${c[0]}" aria-label="${c[0]}" aria-pressed="${S.color.toLowerCase() === c[1].toLowerCase()}"></button>`).join('');
  $('customColor').value = S.color;
  const cn = COLORS.find(c => c[1].toLowerCase() === S.color.toLowerCase()); $('colorName').textContent = cn ? cn[0] : 'Свой цвет ' + S.color.toUpperCase();
  chips($('o-roof'), ROOF.map(r => ({id:r.id, label:r.name, sub:r.sub, block:roofBlock(r, S)})), S.roof, 'roof');
  chips($('o-pt'), PT.map(p => ({id:p.id, label:p.name, sub:p.note})), pt, 'pt');
  /* запас энергии: батарея, бак, баллоны */
  $('batBox').hidden = pt !== 'bev';
  chips($('o-kwh'), BATT_KWH.map(k => ({id:k, label:k + ' кВт·ч'})), S.kwh, 'kwh', 'small');
  chips($('o-chem'), CHEM.map(c => ({id:c.id, label:c.name, sub:c.sub})), S.chem, 'chem');
  $('fuelBox').hidden = !['ice', 'diesel', 'hev', 'phev', 'exotic'].includes(pt);
  $('fuelT').textContent = pt === 'diesel' ? 'Топливный бак (дизель)' : pt === 'phev' ? 'Топливный бак (бензин)' : 'Топливный бак';
  chips($('o-tank'), TANKS.map(v => ({id:v, label:v + ' л'})), S.tank, 'tank', 'small');
  $('gasBox').hidden = pt !== 'gas'; chips($('o-gasv'), GASV.map(v => ({id:v, label:v + ' м³'})), S.gasv, 'gasv', 'small');
  $('h2Box').hidden = pt !== 'fcev'; chips($('o-h2'), H2S.map(v => ({id:v, label:v + ' кг'})), S.h2, 'h2', 'small');
  $('pbBox').hidden = pt !== 'phev'; chips($('o-pb'), PBS.map(v => ({id:v, label:v + ' кВт·ч'})), S.pb, 'pb', 'small');
  $('hbBox').hidden = pt !== 'hev'; chips($('o-hb'), HBS.map(v => ({id:v, label:fmt(v, 1) + ' кВт·ч'})), S.hb, 'hb', 'small');
  /* коробка: сначала тип, потом ступени */
  chips($('o-trtype'), TRT.map(t => { const inf = trTypeInfo(t, S); return inf ? {id:t.id, label:t.name, sub:t.sub, block:inf.block} : null; }).filter(Boolean), curTr.type, 'trtype');
  $('trGearsT').textContent = curTr.type === 'cvt' ? 'Вариант вариатора' : curTr.type === 'hyb' ? 'Схема гибрида' : curTr.type === 'ev' ? 'Ступени редуктора' : 'Количество ступеней';
  chips($('o-tr'), TR.filter(t => t.type === curTr.type && t.pts.includes(pt)).map(t => ({id:t.id, label:t.short, sub:'КПД ' + Math.round(t.eff * 100) + '% · до ' + t.maxNm + ' Нм', block:trBlock(t, S)})), S.tr, 'tr');
  chips($('o-drive'), DRV.map(d => ({id:d.id, label:d.name, sub:pt === 'bev' ? (d.id === 'awd' ? 'Два мотора, лучший старт' : 'Один мотор') : d.sub, block:drvBlock(d, S)})), S.drive, 'drive');
  chips($('o-wheel'), wheelsFor(S).map(w => ({id:w, label:w + '″'})), S.wheel, 'wheel', 'small');
  const fin = by(RIMC, S.rimc);
  chips($('o-rim'), RIM.map(r => ({id:r.id, label:r.name, sub:r.sub, icon:rimIcon(r.id, fin.c)})), S.rim, 'rim');
  $('o-rimc').innerHTML = RIMC.map(c => `<button type="button" class="sw" data-act="set" data-k="rimc" data-v="${c.id}" style="background:${c.c}" title="${c.name}" aria-label="${c.name}" aria-pressed="${S.rimc === c.id}"></button>`).join('');
  $('rimName').textContent = fin.name + ', ' + by(RIM, S.rim).name.toLowerCase();
  chips($('o-tire'), TIRE.map(t => ({id:t.id, label:t.name, sub:t.sub, block:tireBlock(t, S)})), S.tire, 'tire');
  chips($('o-brake'), BRAKE.map(b => ({id:b.id, label:b.name, sub:b.sub})), S.brake, 'brake');
  chips($('o-abs'), ABS.map(a => ({id:a.id, label:a.name, sub:a.sub})), S.abs, 'abs');
  chips($('o-aero'), AERO.map(a => ({id:a.id, label:a.name, sub:a.sub})), S.aero, 'aero');
  const e = ENGBY[S.eng]; $('engSel').textContent = e.name;
  $('motorNote').hidden = pt !== 'bev';
  if (pt === 'bev') $('motorNote').textContent = 'Выбранный мотор ставится на каждую ось: у полного привода моторов два. Сейчас моторов: ' + motorsOf(S) + '.';
  const hint = {bev:'Для электромобиля доступны только электромоторы.', fcev:'Топливные элементы и водородные ДВС.', phev:'Бензиновый двигатель вместе с мотором и батареей.', hev:'Двигатель и электромотор, зарядка не нужна.'}[pt] || 'Только двигатели выбранного типа. Ниже выберите запас топлива.';
  $('engHint').textContent = hint;
  renderEngines();
}
function renderFavs() {
  const all = loadFavs().slice();
  const so = {new:(a, b) => b.ts - a.ts, hp:(a, b) => b.snap.hp - a.snap.hp, t100:(a, b) => (a.snap.t100 || 99) - (b.snap.t100 || 99), price:(a, b) => a.snap.price - b.snap.price};
  all.sort(so[U.favSort]);
  $('favCount').textContent = all.length;
  $('favTools').hidden = !all.length;
  if (!all.length) { $('favList').innerHTML = `<div class="empty-state"><h3>Здесь пока пусто</h3><p>Соберите машину и нажмите «В избранное». Сборка сохранится в этом браузере, и её можно будет открыть в любой момент.</p><button type="button" class="btn primary" data-act="view" data-v="build">Собрать машину</button></div>`; return; }
  $('favList').innerHTML = all.map(f => {
    const sp = f.snap, cs = fix(Object.assign({}, f.cfg));
    return `<article class="fav"><div class="fimg">${carSVG(cs, {id:'f' + f.id})}</div><div class="fbody"><input class="fname" value="${esc(f.name)}" data-act="rename" data-id="${f.id}" aria-label="Название сборки" maxlength="60">
<p class="fmeta">${esc(sp.cls)} · ${esc(by(PT, cs.pt).name)}</p><dl class="fst"><div><dt>Мощность</dt><dd>${fmt(sp.hp)} л.с.</dd></div><div><dt>0–100</dt><dd>${sp.t100 ? fmt(sp.t100, 1) + ' с' : '—'}</dd></div><div><dt>Макс.</dt><dd>${fmt(sp.vmax)} км/ч</dd></div><div><dt>Масса</dt><dd>${fmt(sp.mass)} кг</dd></div><div><dt>Цена</dt><dd>${money(sp.price)}</dd></div></dl>
<div class="frow"><button type="button" class="btn primary" data-act="open" data-id="${f.id}">Открыть</button><button type="button" class="btn" data-act="del" data-id="${f.id}">Удалить</button></div></div></article>`;
  }).join('');
}
function render() {
  renderOptions(); renderStage(); renderWizard(); $('favCount').textContent = loadFavs().length;
  $('tab-build').setAttribute('aria-selected', U.view === 'build'); $('tab-fav').setAttribute('aria-selected', U.view === 'fav');
  $('view-build').hidden = U.view !== 'build'; $('view-fav').hidden = U.view !== 'fav';
  if (U.view === 'fav') renderFavs();
}

const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return h > 10 && h < 15 ? c : m === 1 ? a : m > 1 && m < 5 ? b : c; };
function renderSummary() {
  const c = compute(S), cn = COLORS.find(x => x[1].toLowerCase() === S.color.toLowerCase()), pt = S.pt;
  const energy = pt === 'bev' ? 'АКБ ' + S.kwh + ' кВт·ч ' + by(CHEM, S.chem).name : pt === 'gas' ? S.gasv + ' м³ метана' : pt === 'fcev' ? S.h2 + ' кг водорода' : 'бак ' + S.tank + ' л' + (pt === 'phev' ? ', АКБ ' + S.pb + ' кВт·ч' : pt === 'hev' ? ', АКБ ' + fmt(S.hb, 1) + ' кВт·ч' : '');
  const eng = c.e.name + (pt === 'bev' && c.nm > 1 ? ' × ' + c.nm : '') + ' · ' + energy;
  const rows = [
    [0, 'Кузов', c.b.name + ', ' + c.mat.name.toLowerCase()],
    [1, 'Цвет и крыша', '<i class="dot" style="background:' + S.color + '"></i>' + esc((cn ? cn[0] : S.color.toUpperCase()) + ', ' + (S.roof === 'none' ? 'без доп. опций' : c.roof.name.toLowerCase()))],
    [2, 'Силовая установка', by(PT, pt).name],
    [3, 'Двигатель', eng],
    [4, 'Передача', c.tr.name],
    [5, 'Привод', c.dr.name],
    [6, 'Колёса и диски', S.wheel + '″, ' + c.rim.name.toLowerCase() + ' (' + by(RIMC, S.rimc).name.toLowerCase() + '), шины: ' + c.tire.name.toLowerCase()],
    [7, 'Тормоза', c.br.name + ', ' + c.abs.name.toLowerCase()],
    [8, 'Аэродинамика', c.aero.name]];
  $('sumList').innerHTML = rows.map(r => `<div><dt>${r[1]}</dt><dd>${/^</.test(r[2]) ? r[2] : esc(r[2])}</dd><button type="button" data-act="goto" data-v="${r[0]}">Изменить</button></div>`).join('');
  $('sumHint').textContent = U.done.size >= NSEL ? 'Все шаги заполнены. Сохраните сборку в избранное или вернитесь к любому шагу.' : 'Вы пропустили часть шагов, значения по умолчанию подобраны автоматически.';
}
function renderWizard() {
  const st = U.step, nd = Math.min(NSEL, U.done.size), left = NSEL - nd;
  $('wpStep').textContent = st < NSEL ? 'Шаг ' + (st + 1) + ' из ' + NSEL : 'Последний шаг';
  $('wpLeft').textContent = left ? 'Осталось заполнить: ' + left + ' ' + plural(left, 'шаг', 'шага', 'шагов') : 'Всё заполнено';
  $('wpFill').style.width = (nd / NSEL * 100) + '%';
  $('wpBar').setAttribute('aria-valuenow', nd);
  $('stepper').innerHTML = STEPS.map((n, i) => `<button type="button" class="sp ${U.done.has(i) ? 'done' : ''}" data-act="goto" data-v="${i}" ${i === st ? 'aria-current="step"' : ''}><i>${U.done.has(i) ? '✓' : i + 1}</i>${n}</button>`).join('');
  const cur = document.querySelector('.step[data-step="' + st + '"]');
  document.querySelectorAll('.step[data-step]').forEach(el => { const on = el === cur; if (el.hidden === on) el.hidden = !on; if (!on) el.classList.remove('leave-next', 'leave-prev', 'enter-next', 'enter-prev'); });
  $('btnPrev').disabled = st === 0;
  const nx = $('btnNext');
  if (st < NSEL - 1) nx.textContent = 'Далее: ' + STEPS[st + 1];
  else if (st === NSEL - 1) nx.textContent = 'К итогу';
  else nx.textContent = loadFavs().some(f => cfgKey(f.cfg) === cfgKey(S)) ? 'Убрать из избранного' : 'Сохранить в избранное';
  if (st === SUM) renderSummary();
  const bar = document.querySelector('.stepper .sp[aria-current]'); if (bar && bar.scrollIntoView) { const sb = $('stepper'); sb.scrollLeft = bar.offsetLeft - 16; }
}
function goStep(n) {
  n = Math.max(0, Math.min(STEPS.length - 1, n));
  if (n === U.step || U.busy) return;
  const dir = n > U.step ? 'next' : 'prev';
  if (n === U.step + 1 && U.step < NSEL) U.done.add(U.step);
  const old = document.querySelector('.step[data-step="' + U.step + '"]');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const swap = () => {
    U.step = n; renderWizard();
    const cur = document.querySelector('.step[data-step="' + n + '"]');
    if (!reduce) { cur.classList.remove('enter-next', 'enter-prev'); void cur.offsetWidth; cur.classList.add('enter-' + dir); }
    $('wbody').scrollTop = 0; U.busy = false; scrollEngToSel();
    const w = document.querySelector('.wizard'); if (w.getBoundingClientRect().top < 0) w.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
  };
  if (old && !reduce) { U.busy = true; old.classList.add('leave-' + dir); setTimeout(swap, 170); } else swap();
}
function randomBuild() {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const s = {body:pick(BODY).id, mat:pick(MAT).id, color:pick(COLORS)[1], roof:'none', pt:pick(PT).id, eng:'', tr:'', drive:pick(DRV).id, wheel:pick([16, 17, 18, 19, 20, 21]), rim:pick(RIM).id, rimc:pick(RIMC).id, tire:pick(TIRE).id, brake:pick(BRAKE).id, abs:pick(ABS).id, aero:pick(AERO).id, kwh:pick(BATT_KWH), chem:pick(CHEM).id, tank:null, gasv:null, h2:null, pb:null, hb:pick(HBS)};
  fix(s);
  const engs = ENG.filter(e => e.pt === s.pt && !engBlock(e, s)); s.eng = pick(engs).id; s.pb = null; s.tr = ''; fix(s);
  s.roof = pick(ROOF.filter(r => !roofBlock(r, s))).id;
  s.tire = pick(TIRE.filter(t => !tireBlock(t, s))).id;
  s.tr = pick(TR.filter(t => !trBlock(t, s))).id;
  return fix(s);
}
document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]'); if (!el || el.tagName === 'INPUT') return;
  const act = el.dataset.act;
  if (act === 'set') {
    const k = el.dataset.k; let v = el.dataset.v;
    if (k === 'trtype') {
      const ok = TR.filter(t => t.type === v && t.pts.includes(S.pt) && !trBlock(t, S));
      const pick = ok.find(t => t.id === TR_PREF[v]) || ok[Math.floor(ok.length / 2)];
      if (pick) { S.tr = pick.id; S = fix(S); render(); }
      return;
    }
    if (['wheel', 'kwh', 'tank', 'gasv', 'h2', 'pb', 'hb'].includes(k)) v = +v;
    if (k === 'body') { S.tank = null; S.gasv = null; S.h2 = null; }
    if (k === 'eng' || k === 'pt') S.pb = null;
    S[k] = v; if (k === 'pt' || k === 'body') U.focusSel = true; S = fix(S); render();
  } else if (act === 'view') { U.view = el.dataset.v; render(); scrollEngToSel(); window.scrollTo(0, 0); }
  else if (act === 'xray') { U.xray = !U.xray; renderStage(); }
  else if (act === 'go') { U.go = !U.go; syncGo(); }
  else if (act === 'random') { S = randomBuild(); for (let i = 0; i < NSEL; i++) U.done.add(i); U.focusSel = true; render(); scrollEngToSel(); }
  else if (act === 'reset') { S = defaultState(); U.done.clear(); U.step = 0; U.focusSel = true; render(); }
  else if (act === 'next') { if (U.step === SUM) { document.getElementById('favBtn').click(); } else goStep(U.step + 1); }
  else if (act === 'prev') goStep(U.step - 1);
  else if (act === 'goto') goStep(+el.dataset.v);
  else if (act === 'fav') {
    const a = loadFavs(), k = cfgKey(S), i = a.findIndex(f => cfgKey(f.cfg) === k);
    if (i >= 0) a.splice(i, 1); else { const c = compute(S); a.push({id:Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ts:Date.now(), name:autoName(S, c), cfg:Object.assign({}, S), snap:snap(S, c)}); }
    saveFavs(a); renderStage(); renderWizard(); $('favCount').textContent = a.length;
  } else if (act === 'open') { const f = loadFavs().find(x => x.id === el.dataset.id); if (f) { S = fix(Object.assign({}, f.cfg)); U.view = 'build'; U.focusSel = true; for (let i = 0; i < NSEL; i++) U.done.add(i); U.step = SUM; render(); window.scrollTo(0, 0); } }
  else if (act === 'del') { saveFavs(loadFavs().filter(x => x.id !== el.dataset.id)); renderFavs(); }
  else if (act === 'clearfav') { saveFavs([]); renderFavs(); }
});
document.addEventListener('change', ev => {
  const el = ev.target;
  if (el.dataset.act === 'rename') { const a = loadFavs(), f = a.find(x => x.id === el.dataset.id); if (f) { f.name = el.value.trim() || f.name; saveFavs(a); } }
});
$('customColor').addEventListener('input', e => { S.color = e.target.value; renderStage(); renderOptions(); });
$('engSearch').addEventListener('input', e => { U.q = e.target.value; renderEngines(); });
$('engSort').addEventListener('change', e => { U.sort = e.target.value; renderEngines(); });
$('favSort').addEventListener('change', e => { U.favSort = e.target.value; renderFavs(); });
$('taxRegion').addEventListener('change', e => { U.region = e.target.value; try { localStorage.setItem(REGION_KEY, U.region); } catch (err) {} renderStage(); });
try { const r = localStorage.getItem(REGION_KEY); if (r && TAX[r]) U.region = r; } catch (err) {}
$('taxRegion').value = U.region;
U.focusSel = true; render();

