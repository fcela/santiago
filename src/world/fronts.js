// Street fronts read from photographs and from the catalogue and street elevations of the city's Plan Especial (1997), by OpenStreetMap building number: "material storeys [frames]".
// Material: p white plaster, p#rrggbb coloured plaster, s granite, s#rrggbb coloured stone, x rubble stone, #rrggbb the plaster of a block of flats.
// Storeys, one letter for each above the ground floor: w windows, d tall doors without a balcony, r tall doors behind
// a flush rail, b a balcony for each door, B one long balcony, g glazed gallery,
// m windows with one balcony door in the middle, 0 for a house with a ground floor only, A in first place for a ground floor on stone arches. A number at the end gives the windows (and arches) counted across the front. A second set of storeys after / belongs to the other street fronts of a corner building. Frames: w white (default), g green, k dark.
// The photographs of Rúa dos Concheiros are from 2016; its roadway has been rebuilt since and follows the map instead.
export const FRONTS = {
  // Rúa de San Pedro, north side, from east to west
  97225176: 'p wg', 97225171: 'p Bg', 97225162: 's mw', 97225215: 'p ddg', 1235846197: 'p dd', 97225195: 'p wg', 97225177: 'p w', 97225161: 'p w', 97225166: 'p rr', 97225178: 'p w', 97225173: 'p w', 96960069: 'p m', 96960041: 'p dd', 97225181: 'p wB', 97225186: 'p w', 97225213: 'p w', 97225222: 'p dd', 1235846199: 'p w', 97225182: 'p wB', 97225209: 'p wB', 97225226: 's bbB', 97225172: 's mm', 1235846204: 's mB', 1235846202: 's ww', 97225216: 's ww', 97225179: 'p ww', 97225205: 'p ww', 97225218: 'p dd', 97225180: 'p wB', 97404760: 'p ww', 97404791: 's ww', 97405057: 's mm',
  97225189: 's ww k', 97225190: 's bb', 97225168: 'p rr k', 97225183: 'p dg', 97225169: 's r', 97225224: 'p w k', 97225165: 'p dd k', 97225188: 's dd g', 97225192: 's dB k',
  97404876: 'p w k', 97404831: 's db', 97405054: 's dB', 97405079: 's wB', 97404989: 's wB', 97404779: 's wB', 97404996: 's bb', 97404813: 's bb', 97404888: 's bbb', 97404964: 's bbb', 97404999: 's ddg', 97405011: 'p rrw',
  97404940: 'p wgg', 97405023: 'p bw', 97404924: 'p b k', 97405039: 's ww', 97404833: 's Bgg', 97405041: 'p bb', 97404822: 's bb g', 97404890: 's ww g', 97405013: 's dd',
  // South side, from east to west
  98642017: 'p m', 98959387: 'p ww', 98959447: 'p mB', 98959450: 'p wg', 98959439: 'p dd', 1235851202: 'p wg', 1235851203: 'p ww', 98959353: 'p mm', 98959467: 's mg', 98959410: 'p wg', 98642034: 's mB', 98642032: 'p wg', 98959358: 's dg', 1235729949: 's bb', 504898881: 's w', 98959429: 's wBg', 98959448: 'p wb', 98959356: 'p ww', 98959403: 'p ww', 98959398: 's bg',
  98959376: 'p bg', 98959361: 's Bg', 98959431: 'p bg', 98959351: 'p r k', 98959364: 's Bg', 98959501: 'p dg', 97262896: 's Bw', 97262952: 's bg', 97262960: 's ww k', 97262877: 'p B k',
  97404826: 'p dg', 97404968: 'p dg', 97404770: 'p dg', 97405017: 'p dg', 97404959: 'p dg', 1235861324: 's bg', 1235861325: 's wg', 1235861328: 's dg', 97404951: 's wg', 97404973: 'p gg', 97404910: 's bg', 97404877: 'p dd', 97405090: 's gg',
  97404899: 'p rg', 1235861334: 's wg', 97405029: 'p dg', 1235861331: 'p dg', 97404840: 'p dg', 97404852: 's dg', 539822350: 'p rr', 97404801: 'p rr', 97405002: 's w', 1272093957: 'p Bg', 97404915: 'p ww',
  // San Lázaro, from photographs of 2016: south side from east to west, then north side
  1177326863: 'p#d6d5cc w', 1177326862: 's ww k', 1177326865: 's w k', 1177326860: 'p#b9bba6 w', 1270407762: 'x w', 1177326827: 'p#c4ad8c w', 1270407760: 'p#d8c9a0 r', 1177326825: 'p#d6d5cc w', 1270407740: '#a9855c ww', 1177326840: 'p#8f8b80 w k', 420895813: 'p#b5ae9c r',
  1177326818: 'p#cdc9bb w', 1177326819: 'p#cdc9bb w', 1177326820: 'p#cdc9bb w', 1177326822: 'p#9c9888 ww k', 1177326823: '#bdb39c ww', 420895795: 'p#d6d5cc ww', 1177326857: 'p#d6d5cc w', 1177326855: 'p#b3b3ac w', 1177326854: 'p#d6d5cc w', 420895814: 'p#a5a59e r k', 1753284: 's#94805f ww',
  1270424724: 'p#d6d5cc w', 1177231345: 'p#d6d5cc b k', 1270424720: 'p#d6d5cc w', 1270424718: 'p#d6d5cc w k',
  // Opposite the modern shops before San Lázaro: blocks with paired windows, bays and corner balconies
  504518519: '#cbbfa8 www k', 504518530: '#c4b69c wb k', 504518522: '#d6cdb9 wbw k', 1281237609: '#cbbfa8 bww k', 504518524: '#c9bda4 wwb k', 504518521: '#d6cdb9 www k', 504518528: '#c2b49a bww k', 1281237610: '#dcdad1 www k', 843949318: '#bba98c www k',
  // Casas Reais, north side from east to west, then south side. Upper storeys outside the photographs: 99091158 third, 193312051 second, 193337636 and west to 193337627 second and up
  192521880: 's wgg', 192521867: 'p www', 99091147: 'p wwg', 99091158: 's wmw', 99091161: 's Br', 1255413612: 's bg', 99091156: 'p bbg',
  99091146: 's bgg', 99091163: 's bbr', 99091162: 'p wr', 1255413617: 'p bbw', 99091157: 's Bbbw', 99091168: 's wr', 541432335: 's wb', 193337636: 's www k', 193337626: 'p www', 193337617: 's rrr', 193337645: 's BBww', 193337642: 's Bw', 193337627: 's bw',
  537852585: 's d', 794409643: 's d', 794409641: 's d', 541432340: 's bw g', 193337620: 's wwr k', 193312051: 's Bb', 193312066: 'p Br', 193312054: 'p BBg/rgg', 193312067: 's wwg',
  // Praza de Cervantes
  193312050: 'p wwwg', 1234465947: 'p www g', 1234465946: 's mm k', 193316559: 'p#ddd3b8 bbb', 193133675: 's bbb', 193133635: 's mmd', 193133620: 's rBbg', 193133651: 's BB g', 193133645: 's rrr', 193133638: 's rrrB', 193133648: 's wrr',
  // Acibechería, house by house from numbered photographs: north side from east to west, then south side
  193131587: 's wBw', 193131589: 's wBdB', 193126900: 's wBb g', 193126868: 's rgg', 541432346: 's wbg', 541432347: 's wbg', 193126895: 's rmr', 1273133302: 'p wwg', 193126869: 'p bBg', 193126894: 's rrg', 1273133293: 's ww', 193126882: 's www',
  193133656: 's dmw', 1256351395: 'p wBB k', 193133624: 's wbr', 193133672: 's Brr', 193133649: 'p ww', 193133639: 'p ddg/www', 193133641: 'p rg', 193133643: 's rg', 193133629: 's rr', 193133631: 's rr', 193133621: 's BBB', 193133636: 's Bg', 193133627: 's dBw', 193133694: 's br', 539736793: 's dw', 539736792: 's dw',
  // Praza da Quintana and Praza das Praterías
  193133634: 's 0 g', 193133623: 's wg g', 541432352: 's B', 537852588: 'p wwd', 39237178: 's b',
  // Casas Reais, Praza de Salvador Parga, Praza de Cervantes and Praza da Inmaculada, from the 1997 catalogue
  539822344: 'p bbb', 541432318: 's bb', 99091149: 's wB', 541432336: 's ww', 1255413613: 's bg', 99091169: 's rr', 99091151: 's mw', 99091159: 's wBw', 1255413608: 's rrg', 99091170: 's www', 1255413606: 'p ddg', 99091145: 'p rrB', 541432345: 'p dgg', 541432341: 's www', 1235070729: 's bbg', 193316518: 's bBw', 193316523: 's wBwg', 193316498: 's ww', 192521852: 's wwB', 192521871: 'p www', 193126880: 's ww', 1273133294: 's dd',
  // Houses matched by the unit number of the 1997 catalogue on the city's map of protected buildings: old town, then San Pedro, then Rúa da Angustia
  193133689: 's dBB', 1273133301: 's rBr', 193131588: 'p wrw', 193150714: 's Bww', 1272093964: 'p w', 541432337: 's dB', 193131578: 'p dd', 193126897: 'p ww', 539112492: 'p BBg', 711056555: 's dd', 1255413607: 'p ddg', 1255413605: 'p ddg', 541432344: 'p dgg', 192511335: 's w',
  97404986: 's mmB', 539822349: 's dww', 1235861329: 's rrw', 1235861319: 's dgw', 1235861320: 's dgw', 97262909: 'p w', 97225193: 'p ddB', 97405045: 'p w', 1235846201: 'p ww', 1235846203: 's m', 1235846205: 's mm', 1235846206: 's mm', 1235846200: 'p w',
  97230863: 'p d', 98642008: 'p dw', 98642015: 'p dw', 97225198: 'p d', 97225175: 'p wB', 97225210: 'p rw', 97225220: 'p mw', 97225170: 'p ww', 97225163: 'p ww',
  // Around Praza do Obradoiro: Rúa de Raxoi, Praza de Fonseca, Rúa das Hortas, Rúa da Trinidade and Rúa das Carretas
  201205342: 'p w', 543787982: 'p Bg', 543787978: 'p rg', 543787975: 'p rg', 1275080327: 's wg', 1275080325: 'x rg', 543787961: 'x wg', 999702750: 'p 0', 1248684828: 'p wg', 1248684831: 'p ww', 999702759: 'p rg', 1248684833: 'p rr', 999702757: 'p rr', 1248684838: 'p ww', 1248684839: 'p ww',
  999702754: 'p dg', 1248684842: 'p wg', 999702752: 's ww', 1248684847: 'p b', 999702749: 'x w', 193117497: 'p ww', 193117499: 'p ww', 193117468: 'p ww', 193117482: 'p ww', 193117479: 'p ww', 1234133321: 'p ww', 543776186: 'x ww', 543776185: 'p rr', 201205495: 'p wr', 543776182: 'p rr',
  543776184: 'p wwg', 201205341: 'p w', 1162794662: 'p rg', 1162794664: 'p w', 586412562: 'p b', 586412561: 'p rr', 586412560: 'p ww', 586412563: 'p r', 586412564: 'p r', 586412565: 'p r', 542929714: 'p ww', 542929715: 'p dd', 542929716: 'p dB', 542929717: 'p dB', 542929718: 'p ww',
  542929719: 'p wg', 542929720: 'p wr', 542929721: 's rr', 542929722: 'p wd', 542929730: 'p r', 542929727: 'p wB', 542929726: 'p ww', 542929725: 's mw', 542929724: 'p rr', 542929729: 's wwr', 1162794636: 's mm', 1162794637: 'p mm', 1162794638: 'p wm', 1162794639: 's rg', 1162794640: 'p wB',
  // Rúa do Vilar, Rúa da Raíña, Rúa do Franco
  193319772: 's ww', 193319748: 's Ag', 537825433: 'p Awwg/www', 537825434: 's ABrg/Bgg', 193319766: 's Abg', 193319771: 's Abg/bb', 193319739: 's Abg', 193319747: 's Awg', 1234133313: 's Aww', 543787939: 's ww', 193319741: 's ABb', 1234133322: 's Aww', 543787931: 's ww', 543787934: 'p wg', 193319729: 's Abb/bb',
  193319738: 's Abb/bb', 193319742: 'p rr', 193319751: 's rr', 193117469: 'p r', 193319746: 's mm', 193319765: 's Adg/wdd', 1234133314: 's Adg', 1234133316: 'p wd', 1234133317: 'p wd', 193319732: 's r', 193319743: 'p wB', 193319749: 'p ww', 193319733: 'p ww', 193319735: 's B', 193319773: 's wm',
  193319756: 's ddg', 193319753: 's mm', 193319763: 'p ww', 193319770: 's rrr', 193334559: 's Bg', 193334518: 's Bg', 193334550: 's Abbg', 193334547: 's bbb', 1254403289: 's Abb', 1254403286: 's ABd', 1254403288: 's ww', 1254403283: 's ABgg', 193334556: 's AbbB', 193334539: 's b', 193334548: 's Aww',
  // Rúa de San Francisco and Val de Deus
  193117475: 'p rBr', 193117495: 's bg', 193117493: 'p mwB', 193117486: 's Bgg', 193117492: 's wgg', 542736472: 'p wB', 542736473: 'p ww', 542736470: 's rgg', 542736471: 's ww', 542736468: 's www', 542736469: 's ww', 542736466: 'p rrr', 542736467: 'p www', 193117478: 's wmm', 193117476: 'p wwg',
  193117491: 's ddg', 193117474: 'p dd', 193117485: 's ww',
  // Rúa das Carretas, both sides
  504637344: 'p rg', 504637340: 'p ww', 504637339: 'p wmB', 504637338: 'p wdB', 504637337: 'x wm', 504637336: 'p rrr', 504637335: 's rrr', 542929700: 'p wwg', 504637334: 'p ww', 504637333: 's mgwB', 504637332: 'p ww', 542929702: 'p w', 542929701: 'p r', 203327304: 'p d', 1234719320: 'p rr',
  542929707: 'p dd',
  // Rúa das Hortas, west part
  1162794641: 's dd', 1162794642: 'p w', 1162794643: 'p w', 1162794644: 'p w', 1162794645: 'p w', 1162794646: 'p w', 1162794648: 'p dB', 1162794649: 'p dB', 1162794650: 'x rB', 1162794651: 's dd', 1162794652: 'x ww', 1162794653: 'p rg', 543776202: 'p ww', 543776201: 'x b', 543776200: 's w',
  543776192: 's rr', 543776193: 's rr', 543776199: 'p rr', 543776196: 'p ww', 543776194: 'p w', 543776195: 'p rB', 543776191: 's mB', 201205497: 'p wB', 543776189: 's ww', 543776190: 's wB', 543776188: 's r', 543776187: 'p wB',
  // Rúa Nova, Travesa do Franco, A Conga, Xelmírez
  193334535: 'x rr', 193334575: 'p www', 193334566: 's Amw g 3', 193334567: 's Arr', 1256124430: 's Arr', 193321783: 'p Add', 193321789: 'p ArrB', 193321784: 'p ArrB', 193319769: 'p bg', 193319750: 's dg', 193319723: 'p rg', 193115451: 's b', 193115447: 's wBw', 193141453: 's dg', 193141459: 's dgg',
  193141462: 's bgg', 193141438: 's dgg',
  // Rúa da Troia, Abril Ares, San Xoán
  193124509: 's wgg', 193124508: 's bm', 193124502: 'p ddg', 193124505: 'p ww', 193124503: 's dd', 193124506: 'p ww', 193124500: 's dd', 193126885: 'p ww', 193126870: 'p bbg', 1273133298: 'p wm', 193126887: 'p wmw', 193131590: 's wdg', 193131585: 's dd', 193131580: 's ddB', 193126891: 'p dd',
  193126893: 's ww', 193126878: 's ww',
  // Rúa dos Concheiros: blocks of flats have a colour instead of a material. West side, from north to south
  98959414: '#b9ad97 gggg', 98959374: '#a9c0d6 wwww', 98959424: '#d9d2b4 bbbb', 98959434: '#d3c08c wwww', 98959444: '#d9d2b4 bbbb', 98959430: '#c6a89d bbbb', 98959412: '#8d8177 bbbb', 98959468: '#dcdcd6 bbbb', 98959502: '#e2e2dc www', 98959329: 'p gg k', 98959487: 'p wgg', 98959378: '#e6e6e0 www', 98959426: '#e4e4de bbb', 98959408: '#dfe3ea bbbb', 98959385: '#3f3b38 gggg', 98959359: '#b8ab8c www', 98959395: '#dedcd4 wwwww', 98959404: '#74757a wwwww', 1418058: '#e0d9d2 www', 98959393: '#ddd6b8 bbbb',
  // East side
  99016221: 'p ww k', 99016208: 'p ww', 99016186: '#a0938a gggbb', 99016214: 'p m', 99016196: '#a8a59b wwww', 99016213: '#97958b wwwww', 99016200: '#b8b3a6 wwwww', 99016204: '#e2e2de wwww', 99016210: '#a39478 ww', 99016193: 'p#d8cfca ww', 99016217: 'p ww',
  99016190: '#c0ab7e wwwww', 99016195: '#a38c7d ggggg', 99016223: '#9b9a94 wwwww', 99016222: '#a3a29c wwww', 99016191: '#9a9993 wwwww', 99016185: 's Bw', 99016188: 'p ww', 99016219: '#96948c bbbb', 99016215: 'p w', 99016212: 'p w', 99016203: 'p r',
  // Rúa do Preguntoiro, San Paio de Antealtares, Vía Sacra, Conga and Xelmírez (catalogue sheets 263, 264, 268 to 270)
  193133661: 's bg w 2', 193133681: 's bbg w 2', 193133692: 's bb w 3', 193133654: 'p d w 3', 193133652: 's bBg w 3', 193133659: 's www', 193133679: 's bbb w 2', 193141454: 'p dggg w 3', 193141461: 's dBgg w 2', 193141442: 's bbb', 193141452: 's dB w 2', 193141456: 's bbw w 2', 193141436: 's bgg w 3', 193310672: 's mm w 3',
  // Rúa do Castro, Rúa Nova west side, Rúa do Franco west side, Praza de Cervantes (catalogue sheets 204, 246, 271, 272, 279)
  1234371789: 's mw w 5', 539829996: 'p mw w 3', 539829997: 'p mww w 3', 539829999: 's dd w 4', 539829998: 's ddw w 4', 539830001: 'p dd w 4', 539830000: 'p ddw w 4', 193150702: 's bg w 2', 1235070726: 's bgg w 2', 193115439: 's db w 2', 193115441: 's db w 2', 1234142951: 's rd w 3', 193334557: 's bb w 2', 1256124433: 's bbb w 3', 539870325: 's ABB w 3', 1256124435: 's BBw w 3', 539870326: 's Amg w 3', 1256124436: 's mgw w 3',
  // Avenida de Raxoi and Rúa da Algalia de Arriba (catalogue sheets 100, 101, 105, 230 to 232)
  1248684832: 'p bw w 2', 1248684830: 'p ww w 2', 1248684834: 'p bb w 2', 1248684836: 'p wd w 2', 1248684840: 'p dd w 2', 1248684843: 'p dg w 2', 193316510: 's bgg/www', 193316536: 's rgg/wgg', 193316562: 's ww w 3', 193316533: 's wBw w 2', 193316488: 'p dww w 4', 193316500: 's wBg w 2', 193316490: 's Bb w 3', 193316555: 's bwg w 4', 193316527: 'p bb w 3', 539112482: 's bbg w 3', 539112483: 's bbg w 2', 539112486: 's mg/ddg', 539112489: 's bgg/ddg',
  // Rúa do Valiño and Rúa de San Lázaro (street photographs of 2016 from Panoramax, CC BY-SA 4.0)
  1227463066: 'p w', 1227463065: 'p d', 520133042: 'p d', 1227463067: 'p gg', 1227463057: '#dcdbd6 ggg', 1227463058: '#dcdbd6 www', 1227463059: '#dcdbd6 ggg', 1227463063: '#d4d3ce www', 1227463064: '#d4d3ce www', 130069149: '#9a9a94 www', 1753285: '#e3e3df ww', 1117491675: 'p#8f9496 w', 1117491683: 'p 0', 1117491681: 'p#d9a878 0', 1117491684: 'p#d9b184 w', 1177231352: 'p w', 1177326839: 'p#9a9a92 0', 1177326836: 'p#a58f78 0', 1270424721: 'p#d8c08c w', 1177231347: 'p Bg', 17195421: '#7b3a33 ww', 1249569524: 'p w',
};
