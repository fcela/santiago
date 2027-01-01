// The chapels of San Lázaro and A Angustia, and fronts between Casas Reais and the Arco do Pazo, with proportions read from photographs: the old town hall in Praza de Cervantes,
// the Capela de Ánimas, San Bieito do Campo, Santa María do Camiño, San Martiño Pinario and the Acibechería front of the cathedral.
// `plan` runs before the houses are built: it lowers roofs to the real eaves and marks the walls that are replaced here.
import * as THREE from 'three/webgpu';
import { Builder, Frame } from '../engine/geometry.js';
import { Carver, CORNICE, scale } from './baroque.js';
import { door, gallery, railing, random, sash, surround, wall } from './houses.js';
import { pediment } from './palaces.js';
import { planColleges, xerome } from './colleges.js';
import { fonseca, planFonseca } from './fonseca.js';
import { froitoso, planFroitoso } from './froitoso.js';
import { balconada, dean, planManors, pomas } from './manors.js';
import { parra, parra2, planParra } from './parra.js';
import { miguel, planParishes, salome } from './parishes.js';
import { gotica, planGotica } from './gotica.js';
import { cruz, feixoo, planPazos, theatre } from './pazos.js';
import { faculty, flanks, planFaculty } from './faculty.js';
import { medicine, planMedicine, porch } from './medicine.js';
import { company, planCompany } from './company.js';
import { filosofia, montero, planMazarelos } from './mazarelos.js';
import { campanario, planCampanario } from './campanario.js';
import { antonino, belvis, carme, pastoriza, lowhouse, planChapels, school } from './chapels.js';
import { first, forest, planArrival } from './arrival.js';
import { fonsecaGarden, planFonsecaGarden } from './fonsecagarden.js';
import { odontoloxia, planOdontoloxia } from './odontoloxia.js';
import { medicineRear, planMedicineRear } from './medicinerear.js';
import { planRaxoiBaixa, raxoiBaixa } from './raxoibaixa.js';
import { planHorta, horta } from './hortasanmartino.js';
import { planMoedaVella, moedaVella } from './moedavella.js';
import { planVilarNorte, vilarNorte } from './vilarnorte.js';
import { congaSur, planCongaSur } from './congasur.js';
import { planXelmirezLeste, xelmirezLeste } from './xelmirezleste.js';
import { planXelmirezOeste, xelmirezOeste } from './xelmirezoeste.js';
import { planRecunchoVilar, recunchoVilar } from './recunchovilar.js';
import { planYagoVilar, yagoVilar } from './yagovilar.js';
import { casinoVilar, planCasinoVilar } from './casinovilar.js';
import { planRuaRainaBaixa, ruaRainaBaixa } from './ruarainabaixa.js';
import { planRuaRaina, ruaRaina } from './ruaraina.js';
import { planRuaSanFrancisco, ruaSanFrancisco } from './ruasanfrancisco.js';
import { carretas, planCarretas } from './carretas.js';
import { fonteSanMiguel, planFonteSanMiguel } from './fontesanmiguel.js';
import { oliva, planOliva } from './oliva.js';
import { allerUlloa, planAllerUlloa } from './alleruulloa.js';
import { planTravesaSanPedro, travesaSanPedro } from './travesasanpedro.js';
import { planMedio, rowMedio } from './rowmedio.js';
import { avenidaLugo, concheiros, planConcheiros } from './concheiros.js';
import { concheirosGround, planConcheirosGround } from './concheirosground.js';
import { planCorreos, tower as postTower, wings } from './correos.js';
import { church as orfas, college as huerfanas, pillars, planOrfas, shell } from './orfas.js';
import { planVilar, vilar } from './vilar.js';
import { fork, planFork } from './fork.js';
import { planRamiras, ramiras } from './ramiras.js';
import { faxeira, lanes, planFaxeira, planLane } from './faxeira.js';
import { balconies, palace, planToural, urn } from './toural.js';
import { bays, planPediment } from './pediment.js';
import { entrerruas, planEntrerruas } from './entrerruas.js';
import { clemente, planClemente } from './sanclemente.js';
import { gable, planSenra } from './senra.js';
import { conde, planConde } from './conde.js';
import { dolorosa, planDolorosa } from './dolorosa.js';
import { pitelos, planPitelos } from './pitelos.js';
import { pobo, planPobo } from './pobo.js';
import { antonio, planAntonio } from './santoantonio.js';
import { campas, planTroia } from './troia.js';
import { espirito, planEspirito } from './espirito.js';
import { planFiz, sanfiz } from './sanfiz.js';
import { agostino, planAgostino } from './agostino.js';
import { pescaderia, planPescaderia } from './pescaderia.js';
import { mercado, planMercado } from './mercado.js';
import { planPreguntoiro, preguntoiro } from './preguntoiro.js';
import { caldeireria, planCaldeireria } from './caldeireria.js';
import { avenida, planAvenida } from './avenida.js';
import { planPortaCamino, portacamino } from './portacamino.js';
import { pombal } from './pombal.js';
import { ensinanza } from './ensinanza.js';
import { planResidencia, residencia } from './residencia.js';
import { planVirxeCerca, virxeCerca } from './virxecerca.js';
import { fontinas, planFontinas } from './fontinas.js';
import { cervantes, planCervantes } from './cervantes.js';
import { planSanMiguel, sanmiguel } from './sanmiguel.js';
import { carlos, planCarlos } from './carlos.js';
import { planTangueiro, tangueiro } from './tangueiro.js';
import { inmaculada, planInmaculada, sarmiento } from './inmaculada.js';
import { planPraza, praza } from './praza.js';
import { planPrazaFonseca, prazaFonseca } from './prazafonseca.js';
import { planValino, valino } from './rowvalino.js';
import { borobo, planBorobo } from './rowborobo.js';
import { muina, planMuina } from './rowmuina.js';
import { cancelas, planCancelas } from './cancelas.js';
import { planPonte, ponte } from './rowponte.js';
import { marcos, planMarcos } from './rowmarcos.js';
import { casaConga, planCasaConga } from './casaconga.js';
import { planPombal as planRowPombal, pombal as rowPombal, sanClemente as rowClemente } from './rowpombal.js';
import { colClemente, planColClemente } from './colsanclemente.js';
import { planRowAntonio, rowAntonio } from './rowantonio.js';
import { planRowAlgalia, rowAlgalia, rowPorta } from './rowalgalia.js';
import { algaliaSul, planAlgaliaSul } from './rowalgaliasul.js';
import { planViguri, viguri } from './rowviguri.js';
import { pavillon, planPavillon } from './pavillon.js';
import { planRowRnova, rowRnova } from './rowrnova.js';
import { planRowSenra, senraNorth, senraSouth, senraWest } from './rowsenra.js';
import { hotelCompostela, planHotelCompostela } from './hotelcompostela.js';
import { planRowEntremuros, rowAbaixo, rowEntremuros } from './rowentremuros.js';
import { planRowToural, rowFrancoEnd, rowToural } from './rowtoural.js';
import { clementeEast, clementeNorth, clementeSouth, clementeWest, planRowClemente } from './rowclemente.js';
import { atalaia, cercaEast, mazarelosWall, orfasArcade, planRowMazarelos } from './rowmazarelos.js';
import { convent, mercedarias, planMercedarias, terraces } from './mercedarias.js';
import { galerasMid, galerasNorth, galerasSouth, planRowGaleras } from './rowgaleras.js';
import { planRowHorreo, rowHorreo } from './rowhorreo.js';
import { monteroEast, monteroMid, monteroWest, planRowMontero, teixeiro } from './rowmontero.js';
import { planRowPardinas, rowPardinas } from './rowpardinas.js';
import { planRowRosalia, rowRosalia } from './rowrosalia.js';
import { planRowBranas, rowBranas, rowHorreoEnd } from './rowbranas.js';
import { planRowPexigo, rowPexigo } from './rowpexigo.js';
import { planRowPoza, rowPoza } from './rowpoza.js';
import { planRowTrisca, rowTrisca } from './rowtrisca.js';
import { planRowConde, rowConde } from './rowconde.js';
import { planSanPedro, sanPedro } from './sanpedro.js';
import { planRowBelvis, rowBelvis } from './rowbelvis.js';
import { planRowTrompas, rowTrompas } from './rowtrompas.js';
import { planRowArzua, rowArzua } from './rowarzua.js';
import { planRowRosaliaSur, rowRosaliaSur } from './rowrosaliasur.js';
import { planRowAcibecheriaBaixa, rowAcibecheriaBaixa } from './rowacibecheriabaixa.js';
import { planRowBonaval, rowBonaval } from './rowbonaval.js';
import { planRowRodas, rowRodas } from './rowrodas.js';
import { planFondevila, fondevila } from './fondevila.js';
import { murosquina, planMurosquina } from './murosquina.js';
import { planRowTroia, rowTroia } from './rowtroia.js';
import { planXunta, xunta } from './xunta.js';
import { caetano, planCaetano } from './sancaetano.js';
import { homeSantoGarden, homeSantoNorth, homeSantoWest, planHomeSanto } from './homesanto.js';
import { altiboia, planAltiboia } from './altiboia.js';
import { planViguriBaixa, viguriBaixa } from './rowviguribaixa.js';
import { bombeiros, planBombeiros } from './bombeiros.js';
import { planRodrigoPadron, rodrigoPadron } from './rodrigopadron.js';
import { planSanMartin, sanMartin } from './sanmartin.js';
import { pinarioRoof, planValDeDeus, valDeDeus } from './valdedeus.js';
import { planSanFrancisco, sanFrancisco } from './sanfrancisco.js';
import { conservatorio, planConservatorio } from './conservatorio.js';
import { boxes, planBoxes } from './fontinasboxes.js';
import { montePostes, planMontePostes } from './montepostes.js';
import { planPonteAbaixo, ponteAbaixo } from './ponteabaixo.js';
import { penaMaria, planPenaMaria } from './penamaria.js';
import { pamplona, pamplonaTwins, planPamplona } from './pamplona.js';
import { planTriacastela, triacastela } from './triacastela.js';
import { planRochas, rochas, rochasChapel, rochasEast, rochasShops } from './rochas.js';
import { pastoriza2, planPastoriza } from './pastoriza.js';
import { basquinosAlto, planBasquinosAlto } from './basquinosalto.js';
import { planSantaClaraAlta, santaClaraAlta } from './santaclaraalta.js';
import { planSanRoqueAlto, sanRoqueAlto } from './sanroquealto.js';
import { cervantesLeste, planCervantesLeste } from './cervantesleste.js';
import { planPrazaRoque, prazaRoque } from './prazaroque.js';
import { planSalvadorParga, salvadorParga } from './salvadorparga.js';
import { muinaCorners, planMuinaCorners } from './muinacorners.js';
import { planStrip, strip } from './muinastrip.js';
import { planVesada, vesada } from './vesada.js';
import { parkLazaro, planPark } from './parquelazaro.js';
import { planGarden, garden as hospital } from './lazarogarden.js';
import { planRowSanPedro, rowSanPedro } from './rowsanpedro.js';
import { planRowVilar, rowVilar } from './rowvilar.js';
import { planRowFranco, rowFranco } from './rowfranco.js';
import { planRowConga, rowConga } from './rowconga.js';
import { planSanPedroBaixo, sanPedroBaixo } from './rowsanpedrobaixo.js';
import { planRowCasasReais, rowCasasReais } from './rowcasasreais.js';
import { planRowAcibecheria, rowAcibecheria } from './rowacibecheria.js';
import { planRowLugo, rowLugo } from './rowlugo.js';
import { planRowVedor, rowVedor } from './rowvedor.js';
import { oliveira, planOliveira } from './oliveira.js';
import { cornerParts, planCorners } from './corners.js';
import { clara, claraWall, planClara } from './santaclara.js';
import { planSanRoque, sanRoque } from './sanroque.js';
import { hortas, planHortas } from './hortas.js';
import { planTrindade, trindade } from './trindade.js';
import { planSanMarcos, rowGozo, rowSanMarcos } from './sanmarcos.js';
import { planRowLazaro, rowLazaro, rowPonte } from './lazaro.js';
import { planRowFontes, rowFontes } from './fontes.js';
import { rowAngustia, planRowAngustia } from './angustia.js';
import { planRaxoi, raxoi } from './raxoi.js';
import { castron, planCastron } from './castron.js';
import { planTrompas, trompas } from './trompas.js';
import { ferreiro, lane, planLanes } from './lanes.js';
import { bazar, bicoca, camilo, corner, franco, kiosk, mateo, planTown, seven, troia } from './town.js';
import { cgac, garden, gate, museum, planBonaval, tower } from './bonaval.js';
import { freeze } from './city.js';
const lin = (h, a = .45) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#dcdad2'), GREEN = lin('#23402f'), IRON = lin('#17181a'), BLUE = lin('#3f5866'), DARK = [.03, .03, .03, .9];
const HALL = 193316501, ANIMAS = 43776955, PINARIO = 2601597, BIEITO = 39253497, CAMINO = 96981828, FONDEVILA = 541432340, LAZARO = 158258820, ANGUSTIA = 96960102, REAIS = 99091169, PAZO = [537852585, 794409643, 794409641, 203042856, 504637331, 539840099], near = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .6;
const EDGE = { reais: [[361.32, -133.65], [374.72, -139.31]], hall: [[234.89, -67.08], [260.05, -70.32]], animas: [[297.42, -113.2], [314.04, -108.34]], lazaro: [[2091.58, -673.8], [2090.39, -666.52]], angustia: [[809.65, -193.25], [811.19, -183.84]], camino: [[374.09, -119.13], [371.1, -109.83]], bieito: [[289.27, -55.25], [287.04, -45.88]], pinario: [[81.91, -94.36], [132.36, -102.29]], north: [[104.47, -32.92], [81.08, -30]] };
const TOWERS = [[[133.39, -92.82], [141.86, -94.22], [140.59, -102.58], [132.12, -101.18]], [[75.3, -83.36], [83.69, -84.71], [82.3, -93.3], [73.9, -91.9]]];
const FONTE = [249.5, -59.5];
const base = (W, [a, b]) => { let m = 1e9; for (let i = 0; i <= 8; i++) { const x = a[0] + (b[0] - a[0]) * i / 8, z = a[1] + (b[1] - a[1]) * i / 8, l = Math.hypot(b[0] - a[0], b[1] - a[1]); m = Math.min(m, W.ground(x - (b[1] - a[1]) / l * 1.5, z + (b[0] - a[0]) / l * 1.5)); } return m; };
export function plan(W) {
  planColleges(W); planFonseca(W); planFroitoso(W); planManors(W); planParra(W); planParishes(W); planGotica(W); planPazos(W); planFaculty(W); planMedicine(W); planMedicineRear(W); planOdontoloxia(W); planCompany(W); planMazarelos(W); planCampanario(W); planChapels(W); planBonaval(W); planArrival(W); planTown(W); planCorreos(W); planFonsecaGarden(W); planOliva(W); planFonteSanMiguel(W); planCarretas(W); planRuaSanFrancisco(W); planRuaRaina(W); planRuaRainaBaixa(W); planCasinoVilar(W); planYagoVilar(W); planRecunchoVilar(W); planVilarNorte(W); planXelmirezOeste(W); planXelmirezLeste(W); planCongaSur(W); planMoedaVella(W); planHorta(W); planRaxoiBaixa(W); planAllerUlloa(W); planConcheiros(W); planConcheirosGround(W); planTravesaSanPedro(W); planMedio(W); planLanes(W); planOrfas(W); planToural(W); planFaxeira(W); planLane(W); planPediment(W); planEntrerruas(W); planClemente(W); planSenra(W); planConde(W); planTrompas(W); planCastron(W); planDolorosa(W); planPitelos(W); planPobo(W); planAntonio(W); planTroia(W); planEspirito(W); planFiz(W); planAgostino(W); planPescaderia(W); planMercado(W); planPreguntoiro(W); planCaldeireria(W); planAvenida(W); planPortaCamino(W); planFontinas(W); planCervantes(W); planSanMiguel(W); planCarlos(W); planRaxoi(W); planRowAngustia(W); planRowFontes(W); planRowLazaro(W); planTangueiro(W); planSanMarcos(W); planTrindade(W); planHortas(W); planRowPombal(W); planColClemente(W); planRowAntonio(W); planRowAlgalia(W); planAlgaliaSul(W); planViguri(W); planPavillon(W); planRowRnova(W); planRowSenra(W); planHotelCompostela(W); planRowEntremuros(W); planRowToural(W); planRowClemente(W); planMercedarias(W); planRowMazarelos(W); planRowGaleras(W); planRowHorreo(W); planRowMontero(W); planRowPardinas(W); planRowRosalia(W); planRowBranas(W); planRowPexigo(W); planRowPoza(W); planRowConde(W); planRowBelvis(W); planRowTrompas(W); planCorners(W); planOliveira(W); planRowArzua(W); planRowVedor(W); planRowLugo(W); planRowAcibecheria(W); planRowCasasReais(W); planRowSanPedro(W); planSanPedroBaixo(W); planRowVilar(W); planRowFranco(W); planRowConga(W); planPraza(W); planPrazaFonseca(W); planValino(W); planBorobo(W); planMuina(W); planCancelas(W); planPonte(W); planMarcos(W); planCasaConga(W); planRowBonaval(W); planRowRodas(W); planFondevila(W); planGarden(W); planStrip(W); planVesada(W); planPark(W); planSalvadorParga(W); planMurosquina(W); planRowTroia(W); planPrazaRoque(W); planCervantesLeste(W); planSanRoqueAlto(W); planSantaClaraAlta(W); planBasquinosAlto(W); planPastoriza(W); planCaetano(W); planHomeSanto(W); planTriacastela(W); planPamplona(W); planPenaMaria(W); planPonteAbaixo(W); planMontePostes(W); planBoxes(W); planAltiboia(W); planConservatorio(W); planViguriBaixa(W); planBombeiros(W); planSanFrancisco(W); planValDeDeus(W); planSanMartin(W); planRodrigoPadron(W); planVirxeCerca(W); planResidencia(W); planRochas(W); planXunta(W); planMuinaCorners(W); planRowAcibecheriaBaixa(W); planRowRosaliaSur(W); planSanPedro(W); planClara(W); planSanRoque(W); planRowTrisca(W); planInmaculada(W); planRamiras(W); planFork(W); planVilar(W);
  const is = e => s => near(s.ax, s.az, e[0]) && near(s.bx, s.bz, e[1]);
  for (const b of W.buildings) {
    if (b.id === HALL) { b.h = base(W, EDGE.hall) + 15.4 - b.y; b.skip = is(EDGE.hall); b.look = { m: 's', up: 'www', f: 'w', plain: 1 }; b.fit = 1;
      const f = Frame.wall(null, ...EDGE.hall[0], ...EDGE.hall[1], 0), L = f.length; for (let u = .3; u < L - .3; u += .25) for (let w = -2.7; w < .2; w += .25) { const p = f.p(u, 0, w), k = W.cell(p[0], p[2]), d = Math.abs(u - Math.round(u / (L / 8)) * L / 8); if (k >= 0) W.solid[k] = d < .6 && w > -1.1 ? 1 : 0; } }
    if (b.id === ANIMAS) { b.h = base(W, EDGE.animas) + 13.4 - b.y; const s = b.skip, e = is(EDGE.animas); b.skip = (...a) => e(...a) || !!s?.(...a); b.done = 1; }
    if (b.id === BIEITO) { b.h = base(W, EDGE.bieito) + 10.4 - b.y; b.skip = is(EDGE.bieito); b.done = 1; }
    // Houses of San Lázaro: few shops, wide window spacing, and two full storeys where the photographs show them
    if (b.look && b.r[0][0] > 1700 && b.k === 'house' && b.r[0].length < 40) { b.look.plain = b.id === 1753284 ? 0 : 1; b.h = Math.max(b.h, (b.look.up.length + 1) * 2.8 + .3); }
    if (b.id === REAIS) { b.h = base(W, EDGE.reais) + 10.9 - b.y; b.skip = is(EDGE.reais); b.look = { m: 's', up: 'www', f: 'w', plain: 1 }; b.fit = 1; }
    if (b.id === LAZARO) { b.h = base(W, EDGE.lazaro) + 5.2 - b.y; { const s = b.skip, t = is(EDGE.lazaro); b.skip = (...a) => t(...a) || !!s?.(...a); } b.done = 1; }
    // A Angustia: the mapped outline includes the porch, so the roof is cut at the front wall and ends there in a gable
    if (b.id === ANGUSTIA) { const o = b.r[0], v = b.roof.v; [[14, 810.97, -185.2], [15, 809.92, -191.6]].forEach(([i, x, z]) => { o[i * 2] = v[i * 3] = x; o[i * 2 + 1] = v[i * 3 + 1] = z; }); [v[63], v[64], v[65]] = [810.35, -188.53, 4.79]; b.roof.p = [...b.roof.p.filter(f => ![0, 1, 12, 13, 14, 15].includes(f[0]) && f[0] !== 2), [2, 25, 24, 21, 1], [12, 21, 24, 25, 29, 11]]; b.flush = i => i > 11 || i === 0; b.skip = s => s.ax < 811.3 && s.bx < 811.3; b.done = 1; }
    if (b.id === CAMINO) { b.h = base(W, EDGE.camino) + 10 - b.y; b.skip = s => s.ax < 374.2 && s.bx < 374.2; b.done = 1; }
    if ((PAZO.includes(b.id) || b.id === FONDEVILA) && b.look) b.look.plain = 1;
    if (b.id === PINARIO) { b.h = base(W, EDGE.pinario) + 17 - b.y; b.k = 'old'; b.roof = pinarioRoof(b.roof); b.look = { m: 's', up: 'wwww', f: 'k', plain: 1 }; b.fit = 1; const before = b.skip; b.skip = s => before?.(s) || s.ax > 140.9 && s.bx > 140.9 && Math.max(s.az, s.bz) < -160 && Math.abs(s.az - s.bz) > 20 || [s.ax, s.bx].every(x => x > 81.5 && x < 133.6) && [s.az, s.bz].every(z => z > -103 && z < -84); }
  }
}
export function landmarks(scene, W, M) {
  const out = []; for (const [part, x, z, stone] of [[hall, 247, -69, '#a3987f'], [animas, 306, -111, '#8d887c'], [reais, 368, -137, '#8f8676'], [lazaro, 2091, -670, '#8a7d66'], [angustia, 810, -188, '#8f8672'], [fondevila, 326, -112, '#8b7e67'], [salvadorParga, 334, -140, '#a3977f'], [murosquina, 398, -163, '#a39a8a'], [rowTroia, 197, -85, '#8f8674'], [prazaRoque, 258, -275, '#9a8f7d'], [cervantesLeste, 270, -55, '#a3957c'], [sanRoqueAlto, 320, -390, '#a3957c'], [santaClaraAlta, 410, -625, '#a3957c'], [basquinosAlto, 530, -745, '#a3957c'], [pastoriza2, 695, -825, '#a3957c'], [caetano, 860, -1050, '#9d9079'], [altiboia, 1125, -570, '#b7ab98'], [conservatorio, 1092, -690, '#a59886'], [viguriBaixa, 1021, -642, '#a59886'], [bombeiros, 985, -650, '#a59886'], [sanFrancisco, 15, -290, '#857b6c'], [valDeDeus, 36, -240, '#8f8371'], [sanMartin, 148, -181, '#978c79'], [rodrigoPadron, -46, 292, '#a0937e'], [boxes, 1440, -545, '#b98d7e'], [montePostes, 1460, -700, '#8b7f70'], [ponteAbaixo, 3015, -810, '#77705f'], [penaMaria, 1860, -805, '#c3b7a2'], [pamplona, 1145, -425, '#b9b6ac'], [pamplonaTwins, 1123, -400, '#c9c8c3'], [triacastela, 972, -225, '#8f8672'], [homeSantoGarden, 912, -414, '#8f8672'], [homeSantoWest, 898, -385, '#8f8672'], [homeSantoNorth, 908, -455, '#8f8672'], [rochas, 1750, -783, '#8f8778'], [rochasChapel, 2080, -680, '#8f8778'], [rochasShops, 2580, -635, '#8f8778'], [rochasEast, 2935, -640, '#8f8778'], [xunta, 900, -950, '#aba08a'], [camino, 372, -114, '#a08e6e'], [bieito, 288, -50, '#938a76'], [pinario, 107, -96, '#9a8c74'], [north, 93, -31, '#94866e'], [fountain, ...FONTE, '#8f8672'], [mezonzo, 782.8, -192, '#97907f'], [xerome, 6, 60, '#958a76'], [fonseca, 30, 130, '#a89a80'], [froitoso, -88, -10, '#8f8775'], [dean, 116, 102, '#a09783'], [pomas, 177, 139, '#a08f72'], [parra, 163, -32, '#a19580'], [parra2, 149, -29, '#9c8a6e'], [balconada, 179, 121, '#a08c6e'], [gotica, 226, -167, '#9c8f74'], [campanario, 166, -114.5, '#8d8574'], [filosofia, 291, 260, '#a08e7c'], [montero, 273.1, 264.8, '#aba08a'], [company, 263, 239, '#8f866f'], [medicine, 8, -205, '#b3a081'], [porch, 10, -210, '#b3a081'], [faculty, 266, 201, '#a59b84'], [flanks, 312, 190, '#ab9b7c'], [theatre, 169, 198, '#a3957a'], [cruz, 182, 142, '#a89c84'], [feixoo, 269, 82, '#a89a80'], [salome, 160, 236, '#a39272'], [miguel, 208, -166, '#948a74'], [carme, 337, -521, '#a3977c'], [pastoriza, 638, -789, '#a09681'], [forest, 2166, -699, '#8d7f69'], [first, 635, -72, '#a08a68'], [wings, 27, 188, '#a09a8c'], [fonsecaGarden, -20, 150, '#a3937a'], [allerUlloa, 445, -108, '#b3a68e'], [oliva, 418, -103, '#a59c8c'], [fonteSanMiguel, 175, -214, '#c9c4b8'], [carretas, -94, -100, '#a99a80'], [ruaSanFrancisco, 20, -170, '#8f7f67'], [ruaRaina, 70, 150, '#8f8371'], [ruaRainaBaixa, 62, 200, '#8f8371'], [casinoVilar, 85, 221, '#a89b83'], [yagoVilar, 69, 256, '#a89b83'], [recunchoVilar, 62, 251, '#a89b83'], [vilarNorte, 105, 160, '#a89b83'], [xelmirezOeste, 150, 90, '#a89b83'], [xelmirezLeste, 212, 100, '#a89b83'], [congaSur, 208, 80, '#a89b83'], [moedaVella, 152, -94, '#a89a84'], [horta, 105, -250, '#a0968a'], [raxoiBaixa, -55, 84, '#94806a'], [medicineRear, -70, -196, '#b3a081'], [odontoloxia, -100, -220, '#a5937a'], [travesaSanPedro, 622, -95, '#a08d72'], [rowMedio, 705, -140, '#a08d72'], [concheiros, 900, -200, '#a79b88'], [concheirosGround, 928, -300, '#a79b88'], [avenidaLugo, 977, -300, '#c9c5bb'], [postTower, 32, 184, '#8f8676'], [vilar, 52, 288, '#958d7e'], [fork, 5.5, 332.5, '#8b8882'], [ramiras, 125, 290, '#a8987c'], [lanes, -22, 344, '#a39a86'], [bays, 45, 352, '#989180'], [entrerruas, 90, 304, '#8f8878'], [clemente, -72, 148, '#a39c8c'], [gable, -24, 400, '#9c9280'], [conde, -161, 478, '#a69c8a'], [trompas, 425, 184, '#988d78'], [castron, 482, 565, '#a1978a'], [raxoi, -20, 72, '#a09886'], [rowAngustia, 870, -290, '#a5a198'], [rowFontes, 1250, -570, '#a5a198'], [rowLazaro, 2085, -675, '#a5977f'], [rowPonte, 2945, -668, '#a5977f'], [hortas, -160, 0, '#a5a198'], [hotelCompostela, 131, 430, '#a39c8e'], [mercedarias, 279, 328, '#a3967c'], [convent, 305, 315, '#a3967c'], [terraces, 292, 312, '#a5a198'], [rowHorreo, 132, 515, '#a5a198'], [monteroWest, -215, 580, '#a5a198'], [monteroMid, -120, 555, '#a5a198'], [monteroEast, -20, 530, '#a5a198'], [teixeiro, 45, 580, '#a5a198'], [rowPardinas, 5, 570, '#a5a198'], [rowRosalia, -310, 560, '#a5a198'], [rowBranas, -160, 645, '#a5a198'], [rowPexigo, 425, 350, '#a5a198'], [rowPoza, -440, 50, '#a5a198'], [rowConde, -170, 482, '#a5a198'], [rowBelvis, 640, 50, '#a5a198'], [rowTrompas, 470, 195, '#a3987f'], ...cornerParts, [rowRosaliaSur, -470, 650, '#a59c8e'], [rowAcibecheriaBaixa, 170, -70, '#a3987f'], [rowBonaval, 605, -145, '#a29379'], [rowRodas, 385, -222, '#a29379'], [muinaCorners, 2312, -674, '#948b7a'], [strip, 2430, -656, '#948b7a'], [vesada, 2560, -670, '#948b7a'], [parkLazaro, 2690, -690, '#948b7a'], [hospital, 2195, -685, '#948b7a'], [rowSanPedro, 752, -110, '#a29379'], [sanPedroBaixo, 550, -100, '#a29379'], [algaliaSul, 264, -115, '#988b76'], [viguri, 1020, -510, '#a49d90'], [rowVilar, 98, 180, '#a3967c'], [rowFranco, 28, 235, '#9a8f7c'], [rowConga, 140, 80, '#9c917d'], [praza, 104, -60, '#a09680'], [prazaFonseca, 60, 121, '#a2967f'], [valino, 1862, -742, '#a2967f'], [borobo, 2020, -712, '#a3967f'], [muina, 2440, -665, '#b3a690'], [cancelas, 1615, -840, '#a59683'], [ponte, 2940, -670, '#a99b86'], [marcos, 3545, -950, '#a59a88'], [casaConga, 140, 52, '#9a8c74'], [rowCasasReais, 380, -132, '#a3987f'], [rowAcibecheria, 207, -73, '#a3987f'], [rowLugo, 992, -95, '#a3987f'], [rowVedor, 920, -60, '#a3987f'], [rowArzua, 515, -590, '#a3987f'], [oliveira, 410, -105, '#a3987f'], [sanPedro, 640, -54, '#968c7a'], [clara, 366, -471, '#928a78'], [claraWall, 375, -527, '#928a78'], [sanRoque, 298, -308, '#a39b88'], [rowTrisca, 772, 145, '#a5a198'], [rowHorreoEnd, 90, 590, '#a5a198'], [galerasSouth, -298, -55, '#a5a198'], [galerasMid, -280, -135, '#a5a198'], [galerasNorth, -250, -240, '#a5a198'], [mazarelosWall, 285, 300, '#a5a198'], [cercaEast, 335, 278, '#a5a198'], [orfasArcade, 130, 333, '#a5a198'], [atalaia, 240, -264, '#a5a198'], [clementeSouth, -110, 170, '#a5a198'], [clementeNorth, -20, -240, '#a5a198'], [clementeEast, 200, -40, '#a5a198'], [clementeWest, -302, 8, '#a5a198'], [rowToural, 20, 325, '#a5a198'], [rowFrancoEnd, -2, 332, '#a5a198'], [rowEntremuros, 368, -210, '#a5a198'], [rowAbaixo, 290, -160, '#a5a198'], [senraWest, -33, 432, '#a5a198'], [senraSouth, 45, 428, '#a5a198'], [senraNorth, 45, 410, '#a5a198'], [rowRnova, 120, 312, '#a5a198'], [rowAlgalia, 270, -200, '#a5a198'], [rowPorta, 181, -255, '#a5a198'], [rowAntonio, 205, 370, '#a5a198'], [colClemente, -91, 333, '#a3967d'], [pavillon, -96, 200, '#b7afa2'], [rowPombal, -270, 145, '#a5a198'], [rowClemente, -152, 230, '#a5a198'], [trindade, -76, 105, '#a5a198'], [inmaculada, 75, -48, '#a09886'], [sarmiento, 33, 95, '#b09a78'], [rowSanMarcos, 4270, -1040, '#a1968a'], [rowGozo, 3422, -752, '#a1968a'], [tangueiro, 3014, -650, '#a59c8c'], [carlos, -44, 433, '#a59c8c'], [sanmiguel, 175, -190, '#aaa08e'], [cervantes, 277, -72, '#a89f90'], [fontinas, 603, -38, '#a39781'], [ensinanza, 378, 110, '#a79b84'], [virxeCerca, 400, 75, '#978b77'], [residencia, 412, -10, '#aca08a'], [pombal, -260, 167, '#a39a86'], [portacamino, 460, -166, '#a4977f'], [avenida, 968, -458, '#a59a88'], [caldeireria, 252, 166, '#a09684'], [preguntoiro, 272, 48, '#a69a83'], [mercado, 356, 62, '#a89d88'], [pescaderia, 328, -3, '#a69b88'], [agostino, 351, 5, '#9a9282'], [sanfiz, 317, 130, '#958d7d'], [espirito, 397, -622, '#ab9c84'], [campas, 176, -112, '#a99a84'], [antonio, 249, 326, '#a99c89'], [pobo, 503, -186, '#8f897d'], [pitelos, 290, 445, '#8f897d'], [dolorosa, 366, 461, '#a39c8f'], [faxeira, -27, 357, '#a39a86'], [palace, 56, 328, '#a99c83'], [urn, 50.7, 338.3, '#8f8875'], [balconies, 39, 340, '#a89c86'], [orfas, 183, 290, '#a39679'], [pillars, 193, 284, '#998c74'], [shell, 199, 276, '#a89c84'], [huerfanas, 161, 300, '#b3a486'], [lane, 203, 235, '#a89c85'], [ferreiro, 234.5, 219.5, '#8f8675'], [bazar, 217, 240.5, '#a0927c'], [kiosk, 98, 331, '#8a857a'], [franco, 45, 159, '#8f8a7e'], [camilo, 49, 188, '#8f826e'], [troia, 182, -100, '#968870'], [bicoca, 414, -154, '#968c78'], [corner, 286, 159, '#8f8471'], [seven, -80, 107, '#8d8068'], [mateo, 432, -64, '#b5b0a2'], [museum, 528, -232, '#8f8673'], [gate, 533, -223, '#988e79'], [garden, 526, -191, '#968c78'], [tower, 548.7, -231.2, '#877f6e'], [cgac, 490, -250, '#8f8c83'], [lowhouse, 665, 232, '#948b79'], [belvis, 660, 258, '#948b79'], [antonino, 670, 96, '#a09681'], [school, 671.5, 64, '#a09681']]) { const B = new Builder(x, W.ground(x, z), z); part(B, new Carver(B, lin(stone), true), W, lin(stone)); const g = B.build(M); scene.add(g); freeze(g); out.push({ g, x, z, on: null }); }
  return { parts: out, update(x, z) { for (const o of out) { const d = Math.hypot(o.x - x, o.z - z), v = d < 420, c = d < 90; if (v !== o.g.visible) o.g.visible = v; if (c !== o.on) { o.on = c; for (const m of o.g.children) m.layers[c ? 'enable' : 'disable'](1); } } } };
}
const front = (B, W, e, w = 0) => { const f = Frame.wall(B, ...e[0], ...e[1], base(W, e)); if (!w) return f; const g = f.shift(0, 0, w); g.length = f.length; return g; };
const oculus = (K, f, u, v, r) => { const B = f.B, N = 28, C = i => [Math.cos(i / N * 2 * Math.PI), Math.sin(i / N * 2 * Math.PI)]; for (let i = 0; i < N; i++) { const [a, b] = C(i), [c, d] = C(i + 1); B.poly('glass', [f.p(u, v, .02), f.p(u + a * r, v + b * r, .02), f.p(u + c * r, v + d * r, .02)], [[0, 0], [a, b], [c, d]], [.05, .08, .1, .9], f.n); K.rod(f, [u + a * r * 1.12, v + b * r * 1.12, .06], [u + c * r * 1.12, v + d * r * 1.12, .06], r * .13, 'trim', 6); } for (const [a, b] of [[1, 0], [0, 1]]) K.rod(f, [u - a * r, v - b * r, .04], [u + a * r, v + b * r, .04], .03, 'iron', 4); };
// Old town hall: arcade on square piers, tall doors on a long balcony, single balconies above, green glazed corners, attic.
function hall(B, K, W, c) {
  const f = front(B, W, EDGE.hall), L = f.length, n = 8, s = L / n, R = random(31), at = i => s * (i + .5), arc = Array.from({ length: n }, (_, i) => ({ u: s * i + .45, v: 0, w: s - .9, h: 4.35 }));
  const pier = Array.from({ length: n + 1 }, (_, i) => Math.max(.45, Math.min(L - .45, s * i)));
  // Free-standing piers of banded granite carry the front; behind them an open passage with a white ceiling, lanterns and an arch at each end
  f.box('ashlar', 0, 4.35, -.9, L, 5.1, 0, c, ''); for (const u of pier) { for (let k = 0; k < 6; k++) f.box('ashlar', u - .44, k ? .35 + k * .62 : -1, -.89, u + .44, .95 + k * .62, -.01, c, ''); f.box('trim', u - .42, .3, -.87, u + .42, 4.3, -.03, c, ''); f.box('trim', u - .54, -1, -.98, u + .54, .42, .08, c, ''); }
  B.quad('plaster', f.p(0, 4.4, -3.2), f.p(L, 4.4, -3.2), f.p(L, 4.4, -.9), f.p(0, 4.4, -.9), 0, 0, L, 2.3, WHITE, [0, -1, 0]); for (let i = 1; i < n; i += 2) { const u = s * i; K.rod(f, [u, 4.4, -2], [u, 3.55, -2], .012, 'iron', 4); f.lathe('glass', [[.11, 2.95], [.15, 3.35], [0, 3.36]], u, 0, -2, 6, [.8, .76, .6, .6]); f.lathe('iron', [[.05, 2.86], [.13, 2.92], [.12, 2.96]], u, 0, -2, 6, IRON); f.lathe('iron', [[.17, 3.34], [.1, 3.48], [0, 3.56]], u, 0, -2, 6, IRON); }
  for (const e of [0, 1]) { const a = f.p(e ? L - .03 : .03, 0, e ? -.9 : -3.2), b = f.p(e ? L - .03 : .03, 0, e ? -3.2 : -.9), g = Frame.wall(B, ...(e ? [a[0], a[2], b[0], b[2]] : [a[0], a[2], b[0], b[2]]), f.p(0, 0, 0)[1]), h = { u: .2, v: 0, w: 1.9, h: 3.3, arch: .95 }; wall(g, 'plaster', 0, 2.3, -1, 4.4, [h], WHITE, { depth: .02 }); }
  const q = f.shift(0, 0, -3.2); q.rect('ashlar', 0, -1, L, 4.4, 0, c); arc.forEach((h, i) => { if (i % 3 === 1) { door(q, { u: at(i) - .7, v: 0, w: 1.4, h: 2.9 }, GREEN, R); return; } q.rect('display', at(i) - 1.05, .3, at(i) + 1.05, 3, .05, [1, 1, 1, R()]); surround(q, { u: at(i) - 1.05, v: .3, w: 2.1, h: 2.7 }, c, .14, .08); }); for (const u of pier) { f.box('trim', u - .5, 4.02, -.95, u + .5, 4.16, .05, c, ''); f.box('trim', u - .55, 4.16, -1, u + .55, 4.35, .1, c, ''); }
  const one = arc.map((_, i) => ({ u: at(i) - .62, v: 5.4, w: 1.24, h: 2.9 })), two = arc.map((_, i) => ({ u: at(i) - .6, v: 9.5, w: 1.2, h: 2.5 })), top = arc.map((_, i) => ({ u: at(i) - .5, v: 13.75, w: 1, h: .95 }));
  wall(f, 'plaster', 0, L, 5.1, 9.2, one, WHITE, { depth: .3 }); wall(f, 'plaster', 0, L, 9.2, 13, two, WHITE, { depth: .3 }); wall(f, 'plaster', 0, L, 13, 15.4, top, WHITE, { depth: .25 }); for (const h of [...one, ...two]) { sash(f, h, WHITE, R, { solid: .6, rows: 5 }); surround(f, h, c, .3, .07, false); } for (const h of top) { sash(f, h, WHITE, R); surround(f, h, c, .12, .04); }
  for (const u of [.35, L - .35]) f.box('trim', u - .35, 5.1, 0, u + .35, 12.8, .1, c, 'btd'); f.mould('trim', scale(CORNICE, .5), 0, L, 4.95, c); f.mould('trim', scale(CORNICE, .85), 0, L, 12.6, c); f.mould('trim', scale(CORNICE, .5), 0, L, 15.05, c);
  f.box('trim', .2, 5.2, 0, L - .2, 5.4, .95, c, ''); railing(f, .25, L - .25, 5.4, 0, .88, 1.05, IRON, .13); for (let i = 1; i < n - 1; i++) { f.box('trim', at(i) - 1.05, 9.32, 0, at(i) + 1.05, 9.5, .75, c, ''); railing(f, at(i) - 1, at(i) + 1, 9.5, 0, .7, 1.02, IRON, .13); }
  for (const i of [0, n - 1]) for (const [v, e] of [[5.45, 8.9], [9.4, 12.5]]) gallery(f, at(i) - 1.25, at(i) + 1.25, v, e, lin('#1b2523'), R);
}
// Casas Reais 19, from about 1910: six bays with carved brackets, and an attic of slate scales with six dormers between posts.
function reais(B, K, W, c) {
  const f = front(B, W, EDGE.reais), L = f.length, n = 6, s = L / n, R = random(43), at = i => s * (i + .5), low = Array.from({ length: n }, (_, i) => ({ u: at(i) - .62, v: .1, w: 1.24, h: 2.95 })), one = low.map((_, i) => ({ u: at(i) - .55, v: 4.45, w: 1.1, h: 1.95 })), two = low.map((_, i) => ({ u: at(i) - .43, v: 8, w: .86, h: 1.9 })), slate = lin('#3c424a', .6);
  wall(f, 'ashlar', 0, L, -1, 3.7, low, c, { depth: .4 }); wall(f, 'fine', 0, L, 3.7, 7.35, one, c, { depth: .3 }); low.forEach((h, i) => { if (i % 2) door(f, h, lin('#1d2021'), R); else { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.3, DARK); for (let k = 1; k < 7; k++) K.rod(f, [h.u + h.w * k / 7, .1, -.1], [h.u + h.w * k / 7, 3, -.1], .018, 'iron', 4, [.55, .57, .56, .5]); } surround(f, h, c, .16, .06, false); });
  for (const h of one) { sash(f, h, WHITE, R, { solid: 0 }); surround(f, h, c, .14, .06, false); f.box('trim', h.u - .1, 3.95, 0, h.u + 1.2, 4.4, .08, c); K.relief(f, h.u, 4, h.u + 1.1, 4.36, .1, 5); f.box('carved', h.u + .3, 6.5, 0, h.u + .8, 6.85, .14, c); }
  for (const [v, top] of [[2.55, 3.45], [6.2, 7.1]]) for (let i = 0; i < n; i++) for (const g of [-1, 1]) { const u = at(i) + g * .82; f.box('trim', u - .15, top - .25, 0, u + .15, top, .26, c); K.ball(f, u, top - .42, .14, .15, 7, 1.1); for (let k = 0; k < 3; k++) f.box('trim', u - .12 + k * .09, v, 0, u - .06 + k * .09, top - .55, .1, c); }
  f.mould('trim', scale(CORNICE, .5), 0, L, 3.6, c, true); f.mould('trim', scale(CORNICE, .85), 0, L, 7.2, c, true); f.box('fine', 0, 7.35, 0, L, 7.95, .1, c, 'btd');
  wall(f, 'slate', 0, L, 7.95, 10.7, two, slate, { depth: .3 }); for (let r = 0; r < 9; r++) for (let u = .14 + (r % 2) * .15; u < L - .1; u += .3) { if (two.some(h => Math.abs(u - h.u - .43) < .85)) continue; const v = 8.05 + r * .29; B.poly('slate', [f.p(u - .14, v + .34, .015), f.p(u - .14, v + .12, .05), f.p(u - .08, v + .02, .055), f.p(u, v, .06), f.p(u + .08, v + .02, .055), f.p(u + .14, v + .12, .05), f.p(u + .14, v + .34, .015)], [[0, .3], [0, .1], [.05, 0], [.15, 0], [.22, 0], [.28, .1], [.28, .3]], slate, f.n); }
  for (const h of two) { const m = h.u + .43; sash(f, h, WHITE, R, { solid: .3 }); f.box('trim', m - .47, 9.9, 0, m + .47, 10.75, .2, c); K.relief(f, m - .36, 10, m + .36, 10.7, .22, 7); for (const g of [-1, 1]) { const u = m + g * .62; f.box('fine', u - .16, 7.95, 0, u + .16, 11.25, .3, c, ''); f.box('trim', u - .2, 9.55, 0, u + .2, 9.75, .34, c, ''); f.box('trim', u - .22, 11.25, -.06, u + .22, 11.42, .36, c, ''); for (const e of [-.13, .13]) f.box('trim', u + e - .07, 11.42, 0, u + e + .07, 11.68, .3, c, ''); } }
  f.mould('trim', scale(CORNICE, .4), 0, L, 10.6, [.3, .32, .34, .5], true);
}
// Temple front: two pairs of giant columns under a pediment, with an oculus, the relief of the souls in flames, and a door.
function animas(B, K, W, c) {
  const f = front(B, W, EDGE.animas), L = f.length, m = L / 2, R = random(33), gate = { u: m - 1.1, v: .5, w: 2.2, h: 4.1 }; wall(f, 'ashlar', 0, L, -1, 13.4, [gate], c, { depth: .5 }); door(f, gate, lin('#2c2620'), R); surround(f, gate, c, .35, .12, false); f.mould('trim', scale(CORNICE, .5), m - 1.7, m + 1.7, 5.05, c);
  for (let i = 0; i < 3; i++) f.box('fine', m - 6.6 + i * .3, -.6, 0, m + 6.6 - i * .3, .17 * (i + 1), 2.3 - i * .34, c); for (const g of [-1, 1]) for (const u of [5.5, 3.6]) { K.column(f, m + g * u, .5, 10.9, .95, .6, { fluted: false }); K.pilaster(f, m + g * u, .5, 10.9, 0, .6, .12); }
  f.box('trim', m - 1.95, 6, 0, m + 1.95, 8, .14, c); f.box('carved', m - 1.6, 6.25, .1, m + 1.6, 7.7, .16, K.dark); for (let i = 0; i < 9; i++) { const u = m - 1.36 + i * .34, h = i === 4 ? 1.2 : .95; K.ball(f, u, 6.3 + h, .24, .1, 7, 1.2); f.lathe('carved', [[.16, 0], [.13, h * .45], [.15, h * .75], [.05, h * .92]], u, 6.27, .2, 7, c); } f.mould('trim', scale(CORNICE, .35), m - 2, m + 2, 8, c); oculus(K, f, m, 9.6, .85);
  f.box('trim', m - 6.4, 10.9, 0, m + 6.4, 11.9, 1.5, c); f.mould('trim', scale(CORNICE, .8), m - 6.4, m + 6.4, 11.85, c, true, 1.5); pediment(B, f, m, 6.7, 12.5, 2.3, 1.6, c); B.poly('roof', [f.p(m - 7, 12.5, 1.9), f.p(m, 14.95, 1.9), f.p(m, 14.95, -3), f.p(m - 7, 12.5, -3)].reverse(), [[0, 0], [7, 0], [7, 5], [0, 5]], [.95, .9, .86, .2]); B.poly('roof', [f.p(m, 14.95, 1.9), f.p(m + 7, 12.5, 1.9), f.p(m + 7, 12.5, -3), f.p(m, 14.95, -3)].reverse(), [[0, 0], [7, 0], [7, 5], [0, 5]], [.95, .9, .86, .2]);
  for (let u = m - 6.1; u < m + 6.2; u += .42) f.box('trim', u, 11.62, 1.5, u + .2, 11.84, 1.66, c);
  for (const u of [-5.5, -3.6, 3.6, 5.5]) { const p = f.p(m + u, 0, .95); W.disc(p[0], p[2], .8); }
}
// Parish church front: corner pilasters, a tall door, a half-round window, a pediment and a one-bell belfry.
function bieito(B, K, W, c) {
  const f = front(B, W, EDGE.bieito), L = f.length, m = L / 2, R = random(39), gate = { u: m - 1, v: .3, w: 2, h: 3.7 }, half = { u: m - 1.5, v: 6.6, w: 3, h: 1.5, arch: 1.5 }; wall(f, 'ashlar', 0, L, -1, 5.6, [gate], c, { depth: .5 }); wall(f, 'ashlar', 0, L, 5.6, 10.4, [half], c, { depth: .4 }); door(f, gate, lin('#2c2620'), R); surround(f, gate, c, .3, .1, false); f.mould('trim', scale(CORNICE, .4), m - 1.6, m + 1.6, 4.4, c);
  f.rect('glass', half.u, half.v, half.u + 3, half.v + 1.5, -.35, DARK); for (const a of [.33, .5, .67]) K.rod(f, [m, 6.6, -.3], [m + Math.cos(a * Math.PI) * 1.5, 6.6 + Math.sin(a * Math.PI) * 1.5, -.3], .03, 'iron', 4); for (let i = 0; i < 14; i++) { const p = a => [m + Math.cos(a) * 1.62, 6.6 + Math.sin(a) * 1.62, .04]; K.rod(f, p(Math.PI * i / 14), p(Math.PI * (i + 1) / 14), .12, 'trim', 6); } f.box('trim', m - 1.9, 6.35, 0, m + 1.9, 6.6, .14, c);
  for (const u of [.6, L - .6]) K.pilaster(f, u, 0, 9.6, 0, .5, .18); f.box('trim', 0, 9.6, 0, L, 10.2, .28, c); f.mould('trim', scale(CORNICE, .7), 0, L, 10.1, c, true, .28); pediment(B, f, m, m + .4, 10.7, 2, .55, c);
  for (const g of [0, 1]) { const q = g ? [f.p(m, 12.85, .75), f.p(L + .5, 10.75, .75), f.p(L + .5, 10.75, -4), f.p(m, 12.85, -4)] : [f.p(-.5, 10.75, .75), f.p(m, 12.85, .75), f.p(m, 12.85, -4), f.p(-.5, 10.75, -4)]; B.poly('roof', q.reverse(), [[0, 0], [5, 0], [5, 5], [0, 5]], [.95, .9, .86, .2]); }
  for (const s of [-1, 1]) f.box('fine', m + s * .68 - .25, 12.4, -.7, m + s * .68 + .25, 15.3, .1, c, ''); f.box('fine', m - 1.1, 12.3, -.8, m + 1.1, 13.1, .2, c, ''); f.box('trim', m - 1.15, 15.3, -.85, m + 1.15, 15.55, .25, c, ''); f.lathe('trim', [[.62, 15.55], [.55, 15.9], [.25, 16.4], [.12, 16.9], [0, 17]], m, 0, -.3, 8, c); K.cross(f, m, 17, -.3, 1, IRON); f.lathe('metal', [[.36, 13.7], [.3, 13.85], [.24, 14.4], [.1, 14.65], [0, 14.7]], m, 0, -.3, 12, lin('#5a4a33')); f.box('iron', m - .5, 14.7, -.34, m + .5, 14.78, -.26, IRON, '');
}
// Baroque chapel front: four flat pilasters, a curved pediment over an oval window with a carved wreath and crown, and a square belfry.
function camino(B, K, W, c) {
  const f = front(B, W, EDGE.camino, .5), L = f.length, m = L / 2, R = random(41), gate = { u: m - 1, v: .2, w: 2, h: 4.6 }, N = 24, top = u => 10.4 + 3 * (Math.sqrt(1 - Math.pow((u - m) / (m + 2.4), 2)) - Math.sqrt(1 - Math.pow(m / (m + 2.4), 2))) / (1 - Math.sqrt(1 - Math.pow(m / (m + 2.4), 2)));
  wall(f, 'ashlar', 0, L, -1, 10.4, [gate], c, { depth: .6 }); for (const u of [0, L]) B.quad('ashlar', ...(u ? [[L, -1, 0], [L, -1, -1], [L, 10.4, -1], [L, 10.4, 0]] : [[0, -1, -1], [0, -1, 0], [0, 10.4, 0], [0, 10.4, -1]]).map(p => f.p(...p)), 0, 0, 1, 11, c); door(f, gate, lin('#1f2624'), R); surround(f, gate, c, .38, .16, false); f.box('trim', m - 1.5, 5.3, 0, m + 1.5, 5.6, .3, c); f.mould('trim', scale(CORNICE, .55), m - 1.8, m + 1.8, 5.55, c, true, .1);
  for (const s of [-1, 1]) { for (const u of [m - .65, m - 2.35]) { const x = m + s * u; f.box('trim', x - .6, -1, 0, x + .6, .9, .4, c); f.box('trim', x - .54, .9, 0, x + .54, 1.25, .34, c); f.box('fine', x - .44, 1.25, 0, x + .44, 8.5, .24, c, 'btd'); f.box('trim', x - .5, 8.5, 0, x + .5, 8.85, .32, c); for (const g of [-1, 1]) K.volute(f, x + g * .36, 8.42, .24, .2, g, .14); } const a = m + s * m, b = m + s * 2.1; f.box('trim', Math.min(a, b), 8.85, 0, Math.max(a, b), 9.7, .34, c); f.mould('trim', scale(CORNICE, .85), Math.min(a, b), Math.max(a, b), 9.65, c, true, .34); }
  for (let i = 0; i < N; i++) { const a = L * i / N, b = L * (i + 1) / N; B.poly('ashlar', [f.p(a, 10.4, 0), f.p(b, 10.4, 0), f.p(b, top(b), 0), f.p(a, top(a), 0)], [[a, 0], [b, 0], [b, top(b) - 10.4], [a, top(a) - 10.4]], c, f.n); B.quad('trim', f.p(a, top(a) - .35, .5), f.p(b, top(b) - .35, .5), f.p(b, top(b), .62), f.p(a, top(a), .62), 0, 0, b - a, .35, c); B.quad('trim', f.p(a, top(a) - .35, 0), f.p(b, top(b) - .35, 0), f.p(b, top(b) - .35, .5), f.p(a, top(a) - .35, .5), 0, 0, b - a, .5, c); B.quad('trim', f.p(a, top(a), .62), f.p(b, top(b), .62), f.p(b, top(b), -1), f.p(a, top(a), -1), 0, 0, b - a, 1.6, c); }
  const oval = (r, w, k, mat) => { for (let i = 0; i < 28; i++) { const p = j => [m + Math.cos(j * Math.PI / 14) * r * .78, 8.7 + Math.sin(j * Math.PI / 14) * r, w]; K.rod(f, p(i), p(i + 1), k, mat, 6); } }; for (let i = 0; i < 28; i++) { const p = j => f.p(m + Math.cos(j * Math.PI / 14) * .9, 8.7 + Math.sin(j * Math.PI / 14) * 1.15, .03); B.poly('glass', [f.p(m, 8.7, .03), p(i), p(i + 1)], [[0, 0], [1, 0], [1, 1]], [.05, .08, .1, .9], f.n); } oval(1.2, .1, .13, 'trim'); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; K.ball(f, m + Math.cos(a) * 1.22, 8.7 + Math.sin(a) * 1.55, .06, .13, 6, 1.3); } for (const s of [-1, 1]) for (let i = 0; i < 6; i++) K.ball(f, m + s * (.2 + i * .24), 6.75 + i * i * .035, .06, .13, 6, .8);
  f.box('carved', m - .6, 10.5, 0, m + .6, 10.75, .35, c); for (let i = -2; i <= 2; i++) { K.ball(f, m + i * .26, 11.05 + (2 - Math.abs(i)) * .1, .2, .14, 7, 1.7); } K.ball(f, m, 11.6, .2, .12, 7);
  // Belfry with an arch and a bell on each side
  const y = 13, t = f.shift(m, 0, -1.4); t.box('fine', -1.9, y - 1.5, -1.6, 1.9, y + .5, 1.6, c, ''); K.ring(t, -1.75, 1.75, 1.5, y + .35, scale(CORNICE, .35), -1.5); K.prism(t, 4, 1.35, 0, 0, '', (g, l) => { wall(g, 'fine', 0, l, y + .6, y + 4, [{ u: l / 2 - .5, v: y + 1.1, w: 1, h: 2.2, arch: .5 }], c, { depth: .4 }); for (const u of [.32, l - .32]) K.pilaster(g, u, y + .6, y + 3.9, 0, .26, .14); K.pinnacle(g, .15, y + 4.4, -.1, 1, .2); }); K.band(t, 4, 1.4, y + 3.9, scale(CORNICE, .7)); t.lathe('trim', [[1.5, y + 4.4], [1.2, y + 4.7], [.6, y + 5.1], [.35, y + 5.7], [.45, y + 5.8], [.2, y + 6], [0, y + 6.05]], 0, 0, 0, 8, c); K.cross(t, 0, y + 6, 0, 1.2, WHITE); t.lathe('metal', [[.42, y + 1.6], [.34, y + 1.8], [.27, y + 2.5], [.1, y + 2.75], [0, y + 2.8]], 0, 0, 0, 12, lin('#3a362c'));
}
// Chapel of San Lázaro: a plain gable with an arched door and a belfry of two arches side by side.
function lazaro(B, K, W, c) {
  const f = front(B, W, EDGE.lazaro), L = f.length, m = L / 2, R = random(43), gate = { u: m - .85, v: .15, w: 1.7, h: 3, arch: .85 }, H = 5.2, P = 7.7; wall(f, 'ashlar', 0, L, -1, H, [gate], c, { depth: .5 }); f.rect('glass', gate.u, .15, gate.u + 1.7, 3.15, -.45, DARK); door(f.shift(0, 0, -.1), { ...gate, h: 2.15 }, lin('#1c4431'), R); for (let i = 0; i < 12; i++) { const p = a => [m + Math.cos(a) * 1, 2.3 + Math.sin(a) * 1, .02]; K.rod(f, p(Math.PI * i / 12), p(Math.PI * (i + 1) / 12), .14, 'trim', 6); }
  B.poly('ashlar', [f.p(0, H, 0), f.p(L, H, 0), f.p(m, P, 0)], [[0, H], [L, H], [m, P]], c, f.n); for (const g of [0, 1]) { const q = g ? [f.p(m, P + .1, .4), f.p(L + .4, H - .15, .4), f.p(L + .4, H - .15, -4.5), f.p(m, P + .1, -4.5)] : [f.p(-.4, H - .15, .4), f.p(m, P + .1, .4), f.p(m, P + .1, -4.5), f.p(-.4, H - .15, -4.5)]; B.poly('roof', q.reverse(), [[0, 0], [4.4, 0], [4.4, 5], [0, 5]], [.95, .9, .86, .2]); K.rod(f, g ? [m, P, .3] : [-.3, H - .2, .3], g ? [L + .3, H - .2, .3] : [m, P, .3], .12, 'trim', 6); }
  const y = 7.3; f.box('fine', m - 1.35, y - .9, -.7, m + 1.35, y + .6, .12, c, ''); f.box('trim', m - 1.55, y + .6, -.85, m + 1.55, y + .8, .27, c, ''); for (const u of [-1.12, 0, 1.12]) f.box('fine', m + u - .2, y + .8, -.6, m + u + .2, y + 2.5, .02, c, ''); for (const s of [-1, 1]) { const o = m + s * .56; for (let i = 0; i < 8; i++) { const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8, x0 = o + Math.cos(b) * .36, x1 = o + Math.cos(a) * .36; f.box('fine', x0, y + 2.15 + Math.min(Math.sin(a), Math.sin(b)) * .36, -.6, x1, y + 2.75, .02, c, ''); } f.lathe('metal', [[.24, y + 1.25], [.19, y + 1.38], [.14, y + 1.8], [.05, y + 1.95], [0, y + 1.97]], o, 0, -.28, 12, lin('#3a362c')); f.box('iron', o - .36, y + 1.97, -.32, o + .36, y + 2.05, -.24, IRON, ''); }
  f.box('fine', m - 1.32, y + 2.5, -.6, m + 1.32, y + 3, .02, c, ''); f.box('trim', m - 1.6, y + 3, -.85, m + 1.6, y + 3.2, .27, c, ''); const t = f.shift(0, 0, -.6); pediment(B, t, m, 1.5, y + 3.2, .75, .75, c); B.poly('trim', [t.p(m + 1.5, y + 3.2, 0), t.p(m - 1.5, y + 3.2, 0), t.p(m, y + 3.95, 0)], [[0, 0], [3, 0], [1.5, .75]], c, f.n.map(v => -v)); f.box('trim', m - .2, y + 3.8, -.5, m + .2, y + 4.2, -.1, c, ''); K.ball(f, m, y + 4.4, -.3, .22, 8);
}
// Chapel of A Angustia: a white gable with a niche and a square window, a belfry of two arches with pinnacles, and a tiled porch.
function angustia(B, K, W, c) {
  const b = W.buildings.find(b => b.id === ANGUSTIA), f = front(B, W, EDGE.angustia), L = f.length, m = L / 2, R = random(47), H = b.y + b.h - f.o[1], P = H + 2.1, F = Math.max(...[-3.7, 0, 3.7].flatMap(u => [.3, 3].map(w => { const p = f.p(m + u, 0, w); return W.ground(p[0], p[2]) - f.o[1]; }))) + .1, gate = { u: m - 1, v: F, w: 2, h: 3 - F }, win = { u: m - .75, v: H - 2.5, w: 1.5, h: 1.6 }, TILE = [.95, .9, .86, .2];
  wall(f, 'plaster', 0, L, -1, H - 3, [gate], WHITE, { depth: .5 }); wall(f, 'plaster', 0, L, H - 3, H, [win], WHITE, { depth: .5 }); door(f, gate, lin('#3d2a20'), R); surround(f, gate, c, .28, .06, false); sash(f, win, WHITE, R, { back: .35, rows: 4 }); surround(f, win, c, .26, .06); B.poly('plaster', [f.p(0, H, 0), f.p(L, H, 0), f.p(m, P, 0)], [[0, H], [L, H], [m, P]], WHITE, f.n);
  for (const u of [0, L]) f.box('trim', Math.max(0, u - .5), -1, 0, Math.min(L, u + .5), H - .05, .06, c); for (const s of [-1, 1]) K.rod(f, [m + s * (m + .1), H - .02, .12], [m, P + .02, .12], .1, 'trim', 6);
  f.box('trim', m - .5, H - .45, 0, m + .5, H - .3, .22, c); for (const s of [-1, 1]) f.box('trim', m + s * .42 - .09, H - .3, 0, m + s * .42 + .09, H + .75, .12, c); f.rect('glass', m - .34, H - .3, m + .34, H + .8, .02, DARK); for (let i = 0; i < 8; i++) { const q = a => [m + Math.cos(a) * .42, H + .75 + Math.sin(a) * .5, .06]; K.rod(f, q(Math.PI * i / 8), q(Math.PI * (i + 1) / 8), .09, 'trim', 6); } K.statue(f, m, H - .3, .1, .85);
  // Belfry on a stepped base
  const y = P + .15; f.box('ashlar', m - 2, P - 1.05, -.8, m + 2, y - .15, .25, c, ''); f.box('trim', m - 2.15, y - .15, -.95, m + 2.15, y, .38, c, ''); for (const u of [-1.17, 0, 1.17]) { f.box('fine', m + u - .21, y, -.65, m + u + .21, y + 1.8, .02, c, ''); f.box('trim', m + u - .25, y + 1.2, -.69, m + u + .25, y + 1.32, .06, c, ''); }
  for (const s of [-1, 1]) { const o = m + s * .585; for (let i = 0; i < 8; i++) { const a = Math.PI * i / 8, d = Math.PI * (i + 1) / 8; f.box('fine', o + Math.cos(d) * .38, y + 1.32 + Math.min(Math.sin(a), Math.sin(d)) * .38, -.65, o + Math.cos(a) * .38, y + 1.9, .02, c, ''); } f.lathe('metal', [[.25, y + .45], [.2, y + .58], [.15, y + 1], [.05, y + 1.15], [0, y + 1.17]], o, 0, -.3, 12, lin('#3a362c')); f.box('iron', o - .38, y + 1.17, -.34, o + .38, y + 1.25, -.26, IRON, ''); K.sweep(f, m + s * 2, y, m + s * 1.4, y + .9, -.3, .35); K.pinnacle(f, m + s * 1.25, y + 2.45, -.3, 1.15, .16); K.sweep(f, m + s * 1.05, y + 2.45, m + s * .3, y + 2.95, -.3, .4); }
  f.box('fine', m - 1.4, y + 1.8, -.68, m + 1.4, y + 2.2, .05, c, ''); f.box('trim', m - 1.6, y + 2.2, -.88, m + 1.6, y + 2.45, .25, c, ''); f.box('fine', m - .34, y + 2.45, -.62, m + .34, y + 3.05, .02, c, ''); f.lathe('trim', [[.44, y + 3.05], [.4, y + 3.15], [.18, y + 3.45], [.08, y + 3.75], [0, y + 3.8]], m, 0, -.3, 8, c); K.ball(f, m, y + 3.85, -.3, .11, 8); K.cross(f, m, y + 3.9, -.3, .95, IRON);
  // Porch, 3 m deep: low wall, square pillars and a hipped tile roof against the front
  const a = m - 3.7, z = m + 3.7, D = 3, E = 2.75, T = 3.95, o = .4; for (const u of [a, m - 1.25, m + 1.25, z]) { f.box('trim', u - .2, -.6, D - .4, u + .2, E, D, c, ''); f.box('trim', u - .26, E - .16, D - .46, u + .26, E, D + .06, c, ''); }
  for (const [u, q] of [[a, m - 1.25], [m + 1.25, z]]) { f.box('ashlar', u, -.6, D - .35, q, .75, D - .05, c, ''); f.box('trim', u - .02, .75, D - .42, q + .02, .87, D + .02, c, ''); } for (const u of [a, z]) { f.box('ashlar', u - .16, -.6, 0, u + .16, .75, D - .3, c, ''); f.box('trim', u - .2, .75, 0, u + .2, .87, D - .3, c, ''); }
  f.box('trim', a - .2, -.6, 0, z + .2, F, D, c, ''); const wood = lin('#4a3524'); f.box('wood', a - .15, E, D - .35, z + .15, E + .2, D - .08, wood, ''); for (const u of [a, z]) f.box('wood', u - .13, E, 0, u + .13, E + .2, D - .2, wood, ''); for (let u = a + .3; u < z; u += .55) { const t = Math.min(1, (u - a + o) / (1.6 + o), (z + o - u) / (1.6 + o)); K.rod(f, [u, E + .02 + (T - E - .12) * t, (D + o) * (1 - t) + .05], [u, E + .02, D + o - .1], .045, 'wood', 4); }
  const Q = [[a - o, E + .12, 0], [a - o, E + .12, D + o], [z + o, E + .12, D + o], [z + o, E + .12, 0], [z - 1.6, T, 0], [a + 1.6, T, 0]], face = (...i) => { const p = i.map(j => Q[j]), q = p.map(v => f.p(...v)), h = p[0], along = i.includes(5) && i.includes(4); B.poly('roof', q, p.map(v => along ? [v[0], D + o - v[2]] : [v[2], Math.abs(v[0] - h[0]) * 1.1]), TILE); B.poly('wood', q.slice().reverse().map(v => [v[0], v[1] - .05, v[2]]), p.map(v => [v[0], v[2]]).reverse(), wood); }; face(1, 2, 4, 5); face(0, 1, 5); face(2, 3, 4);
}
// Monastery front: four rows of windows, a columned portal with an attic crowned by Saint Martin, and two corner towers.
function pinario(B, K, W, c) {
  const e = EDGE.pinario, f = front(B, W, e), L = f.length, R = random(35), m = 25.6, H = 17, pane = (g, h, back = .3) => { sash(g, h, BLUE, R, { back, leaves: 2, rows: 4 }); surround(g, h, c, .2, .06); };
  const rows = [[1.1, .9, 1.2, .45], [4.9, 1, 1.5, 0], [8.5, 1.1, 2, 0], [12.5, 1.1, 2.1, 0]]; for (const [a, b, n] of [[0, 19.2, 4], [32, L, 5]]) { let v0 = -2; rows.forEach(([v, w, h, arch], r) => { const v1 = r < 3 ? rows[r + 1][0] - .8 : H, hs = Array.from({ length: n }, (_, i) => ({ u: a + (b - a) * (i + .5) / n - w / 2, v, w, h, arch })); wall(f, 'ashlar', a, b, v0, v1, hs, c, { depth: .5 }); for (const q of hs) pane(f, q, .4); v0 = v1; }); f.mould('trim', scale(CORNICE, .35), a, b, 3.9, c, false); f.mould('trim', scale(CORNICE, 1.1), a, b, 16.1, c); for (let i = 0; i <= n; i++) K.pinnacle(f, a + (b - a) * i / n + (i ? i === n ? -.4 : 0 : .4), 17, .3, 2.5, .28); }
  const g = f.shift(m, 0, 1.8), gate = { u: -1.6, v: 1.4, w: 3.2, h: 5.6 }, win = { u: -.8, v: 11.6, w: 1.6, h: 2.4 }; wall(g, 'fine', -6.4, 6.4, -2, 8, [gate], c, { depth: .8 }); wall(g, 'fine', -6.4, 6.4, 8, H, [win], c, { depth: .5 }); for (const s of [-1, 1]) B.quad('ashlar', ...(s < 0 ? [[-6.4, -2, -1.8], [-6.4, -2, 0], [-6.4, H, 0], [-6.4, H, -1.8]] : [[6.4, -2, 0], [6.4, -2, -1.8], [6.4, H, -1.8], [6.4, H, 0]]).map(p => g.p(...p)), 0, 0, 1.8, 19, c);
  door(g, gate, lin('#2a3f4c'), R); surround(g, gate, c, .4, .14, false); g.mould('trim', scale(CORNICE, .55), -2.3, 2.3, 7.5, c); K.relief(g, -1.6, 8.1, 1.6, 8.6, .05, 41); g.box('trim', -1, 8.2, 0, 1, 8.45, .6, c); K.statue(g, 0, 8.45, .3, 2.3); pane(g, win); g.box('trim', -2.4, 11.35, 0, 2.4, 11.55, .8, c, ''); railing(g, -2.35, 2.35, 11.55, 0, .75, 1, IRON, .13);
  for (const s of [-1, 1]) for (const u of [5.4, 3.3]) { g.box('trim', s * u - .85, -1, 0, s * u + .85, 2.6, 1.5, c); K.column(g, s * u, 2.6, 14.6, .75, .56); }
  g.box('trim', -6.4, 14.6, 0, 6.4, 15.9, 1.4, c); g.mould('trim', scale(CORNICE, 1.1), -6.4, 6.4, 15.9, c, true, 1.4); g.box('fine', -6.4, 16.8, -1.8, 6.4, 17.2, 1.4, c, '');
  // Attic with the coat of arms, scrolls, obelisks and the horseman
  g.box('fine', -3, 17.2, -1.2, 3, 24, .4, c, ''); for (const s of [-1, 1]) { K.pilaster(g, s * 2.45, 17.2, 23.4, .4, .42, .3); K.sweep(g, s * 5.3, 17.2, s * 3, 21, -.3, .5); for (const [u, h] of [[5.7, 5.4], [4.5, 4.2]]) K.pinnacle(g, s * u, 17.2, .5, h, .42); K.pinnacle(g, s * 2.5, 24.7, 0, 3, .32); } K.relief(g, -1.8, 18, 1.8, 22.6, .42, 43); K.ring(g, -3, 3, .4, 23.7, scale(CORNICE, .9)); g.box('fine', -1.3, 24.4, -.8, 1.3, 25.4, .4, c, ''); K.statue(g, .1, 26.3, -.1, 1.9);
  g.box('carved', -.95, 26, -.35, .75, 26.8, .25, c, ''); for (const [u, h] of [[-.8, .75], [-.45, .75], [.4, .75], [.65, .75]]) g.box('carved', u - .09, 25.4, -.15, u + .09, 26.1, .1, c, ''); K.rod(g, [.7, 26.6, -.05], [1.15, 27.4, -.05], .2, 'carved', 6); K.ball(g, 1.3, 27.45, -.05, .24, 7, .8);
  for (let i = 0; i < 8; i++) g.box('fine', -4.6 + i * .1, -1, 1.4, 4.6 - i * .1, .175 * (i + 1), 5.6 - i * .36, c); { for (let u = -4.4; u <= 4.4; u += .8) for (let w = 1.2; w < 5.6; w += .8) { const p = g.p(u, 0, w); W.disc(p[0], p[2], .6); } } for (const s of [-1, 1]) { g.box('trim', s * 4.9 - .35, -1, 1.4, s * 4.9 + .35, 1.7, 5.8, c); for (const w of [1.9, 5.4]) K.pinnacle(g, s * 4.9, 1.7, w, 1.9, .3); }
  // Corner towers
  for (const P of TOWERS) { const y = base(W, [P[0], P[1]]), up = f.o[1] - y; for (let i = 0; i < 4; i++) { const t = Frame.wall(B, ...P[i], ...P[(i + 1) % 4], f.o[1]), l = t.length, k = l / 2, low = [{ u: k - .5, v: 4.4, w: 1, h: 1.5 }, { u: k - .6, v: 8.1, w: 1.2, h: 2.5 }, { u: k - .6, v: 12.6, w: 1.2, h: 2.5 }], arc = [-2, 0, 2].map(o => ({ u: k + o - .65, v: 18.4, w: 1.3, h: 2.6, arch: .65 })), out = P === TOWERS[0] ? i === 0 || i === 3 : i < 2; if (out) { wall(t, 'ashlar', 0, l, -up - 2, 17, low, c, { depth: .4 }); for (const h of low) pane(t, h); for (const v of [8.1, 12.6]) { t.box('trim', .9, v - .25, 0, l - .9, v, .95, c, ''); railing(t, .95, l - .95, v, 0, .9, 1.05, IRON, .14); for (const u of [1.4, k, l - 1.4]) t.box('trim', u - .15, v - .75, 0, u + .15, v - .25, .7, c); } for (const u of [.45, l - .45]) t.box('trim', u - .45, -up - 1, 0, u + .45, 16.6, .1, c, 'btd'); }
    wall(t, 'ashlar', 0, l, 17, 22.6, arc, c, { depth: .4 }); for (const h of arc) { sash(t, h, BLUE, R, { back: .3, rows: 4 }); surround(t, { ...h, h: h.h - .65 }, c, .16, .05); } t.mould('trim', scale(CORNICE, .7), 0, l, 16.6, c); t.mould('trim', scale(CORNICE, 1.1), 0, l, 22, c); K.pinnacle(t, .3, 22.9, -.3, 2.8, .32); }
    const x = P.reduce((s, p) => s + p[0], 0) / 4, z = P.reduce((s, p) => s + p[1], 0) / 4; for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; B.poly('roof', [[a[0], f.o[1] + 22.9, a[1]], [b[0], f.o[1] + 22.9, b[1]], [x, f.o[1] + 25.2, z]], [[0, 0], [8.5, 0], [4.2, 4.8]], [.95, .9, .86, .2]); } }
}
// North front of the cathedral: twin doors, two storeys of columns, side pediments and a central attic with Saint James.
function north(B, K, W, c) {
  const f = front(B, W, EDGE.north, .5), L = f.length, g = f.shift(L / 2, 0, 0), R = random(37), k = L / 2, A = [-8.1, -1.95, 1.95, 8.1], low = A.map(u => Math.abs(u) < 4 ? { u: u - 1.1, v: .3, w: 2.2, h: 5.3, arch: 1.1 } : { u: u - .7, v: 2.6, w: 1.4, h: 3.2, arch: .7 }), high = A.map(u => ({ u: u - .75, v: 11.3, w: 1.5, h: 4, arch: .75 }));
  wall(g, 'fine', -k, k, -2, 9.4, low, c, { depth: .7 }); wall(g, 'fine', -k, k, 9.4, 19.6, high, c, { depth: .6 }); for (const s of [-1, 1]) B.quad('ashlar', ...(s < 0 ? [[-k, -2, -.6], [-k, -2, 0], [-k, 19.6, 0], [-k, 19.6, -.6]] : [[k, -2, 0], [k, -2, -.6], [k, 19.6, -.6], [k, 19.6, 0]]).map(p => g.p(...p)), 0, 0, .6, 21, c);
  low.forEach((h, i) => { if (i % 3) { g.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.6, DARK); door(g.shift(0, 0, -.2), { ...h, h: 4.2 }, lin('#2f2a22'), R); for (let j = 1; j < 6; j++) { const a = Math.PI * j / 6; K.rod(g, [h.u + 1.1, 4.55, -.5], [h.u + 1.1 + Math.cos(a) * 1.05, 4.55 + Math.sin(a) * 1.05, -.5], .025, 'iron', 4); } K.relief(g, h.u, 6.1, h.u + 2.2, 8, .04, 50 + i); } else { sash(g, h, lin('#20262a'), R, { back: .5, rows: 6, m: 'iron', bar: .04 }); surround(g, { ...h, h: h.h - .7 }, c, .22, .08); } });
  high.forEach((h, i) => { sash(g, h, lin('#20262a'), R, { back: .45, rows: 7, m: 'iron', bar: .04 }); surround(g, { ...h, h: h.h - .75 }, c, .26, .1); K.relief(g, h.u - .1, 15.7, h.u + 1.6, 17.6, .03, 60 + i); });
  const P = [11, 5.7, 4.1]; for (const s of [-1, 1]) for (const u of P) { for (const [a, b, r] of [[.9, 8.3, .42], [9.9, 18, .4]]) { g.box('trim', s * u - .62, a - (a < 1 ? 2 : .5), 0, s * u + .62, a, 1.15, c); K.column(g, s * u, a, b, .58, r, { fluted: false }); K.pilaster(g, s * u, a, b, 0, r, .1); } } for (const [a, b] of [[.9, 8.3], [9.9, 18]]) K.pilaster(g, 0, a, b, 0, .38, .25); K.statue(g, 0, 11.4, .55, 2.2); g.box('trim', -.5, 11.1, 0, .5, 11.4, .95, c);
  for (const [v, q] of [[8.3, .95], [18, 1.15]]) { g.box('trim', -k, v, 0, k, v + .6, .35, c); g.mould('trim', scale(CORNICE, q), -k, k, v + .55, c, true, .35); for (const s of [-1, 1]) for (const [a, b] of [[10.3, 11.7], [3.5, 6.3]]) { g.box('trim', Math.min(s * a, s * b), v, 0, Math.max(s * a, s * b), v + .6, 1.15, c); K.ring(g, Math.min(s * a, s * b), Math.max(s * a, s * b), 1.15, v + .55, scale(CORNICE, q), .35); } }
  for (const s of [-1, 1]) { pediment(B, g, s * 8.1, 3.3, 19.6, 1.7, .7, c); g.box('fine', s * 8.1 - 3.6, 19.4, -.6, s * 8.1 + 3.6, 19.62, .5, c, ''); K.relief(g, s * 8.1 - 1.4, 21.2, s * 8.1 + 1.4, 22.8, .1, 66); for (const u of [11.3, 5.2]) K.pinnacle(g, s * u, 19.6, .3, 3.2, .36); K.sweep(g, s * 6.6, 19.6, s * 4.7, 23.4, -.2, .5); }
  g.box('fine', -4.7, 19.4, -.8, 4.7, 24.6, .3, c, ''); for (const u of [-4.2, -1.75, 1.75, 4.2]) K.pilaster(g, u, 19.8, 24.2, .3, .36, .28); for (const u of [-3, 0, 3]) K.statue(g, u, 20.2, .55, 2.5); g.mould('trim', scale(CORNICE, .85), -4.7, 4.7, 24.2, c, true, .3); { const N = 14, r = 4.9; for (let i = 0; i < N; i++) { const a = i / N * 2 - 1, b = (i + 1) / N * 2 - 1, h = x => 24.9 + 1.6 * Math.sqrt(1 - x * x * .92); B.poly('fine', [g.p(a * r, 24.8, .3), g.p(b * r, 24.8, .3), g.p(b * r, h(b), .3), g.p(a * r, h(a), .3)], [[a * r, 0], [b * r, 0], [b * r, 2], [a * r, 2]], c, g.n); K.rod(g, [a * r, h(a), .3], [b * r, h(b), .3], .2, 'trim', 6); } } K.ball(g, 0, 25.6, .3, .5, 10); K.statue(g, 0, 26.6, .1, 2.6); for (const u of [-4.4, 4.4]) K.pinnacle(g, u, 24.9, .1, 2.8, .3);
}
// Fonte da Angustia, set in the wall below the chapel: a monk with a staff under a shell and a pediment, a winged head over the spout, and a half-round basin.
function mezonzo(B, K, W, c) {
  const y = W.ground(782.8, -190.9), f = new Frame(B, [782.75, y, -192.78], [1, 0, 0], [0, 0, 1]), a = 1.02, S = 1.08, E = 2.12; f.box('ashlar', -2.6, -.5, -.45, 2.6, 2.95, 0, c, ''); f.box('trim', -2.7, 2.95, -.55, 2.7, 3.1, .1, c, '');
  f.box('fine', -a, -.4, 0, a, S - .12, .1, c); f.box('trim', -a - .12, S - .12, 0, a + .12, S - .04, .16, c); f.box('trim', -a - .18, S - .04, 0, a + .18, S + .05, .24, c); f.box('fine', -a, S + .05, 0, a, E, .05, c);
  for (const s of [-1, 1]) { f.box('trim', s * .86 - .14, S + .05, 0, s * .86 + .14, E - .1, .13, c); f.box('trim', s * .88 - .19, E - .1, 0, s * .88 + .19, E + .04, .2, c); K.rod(f, [s * (a + .16), E + .06, .1], [0, E + .5, .1], .075, 'trim', 6); }
  B.poly('fine', [f.p(-a - .1, E + .02, .06), f.p(a + .1, E + .02, .06), f.p(0, E + .46, .06)], [[0, 0], [2, 0], [1, .5]], c, f.n);
  { const q = i => { const t = Math.PI * (.02 + .96 * i / 22), r = i % 2 ? .46 : .42; return [Math.cos(t) * r, E - .2 + Math.sin(t) * r, i % 2 ? .3 : .24]; }; for (let i = 0; i < 22; i++) { const l = q(i), m = q(i + 1); B.poly('carved', [f.p(0, E - .24, .06), f.p(...l), f.p(...m)], [[0, 0], [l[0], l[1]], [m[0], m[1]]], c); B.poly('carved', [f.p(0, E - .24, .055), f.p(...m), f.p(...l)], [[0, 0], [m[0], m[1]], [l[0], l[1]]], c); K.rod(f, l, m, .018, 'carved', 5); } }
  f.box('carved', -.34, S + .3, .05, .34, S + .4, .26, c); K.statue(f, 0, S + .4, .16, .8, { staff: 1 }); K.ball(f, 0, S + .17, .13, .085, 8, 1.2); for (const s of [-1, 1]) for (const [r, d] of [[.4, .2], [.36, .14], [.28, .08]]) K.rod(f, [s * .07, S + .13, .1], [s * r, S + d, .09], .03, 'carved', 6);
  K.ball(f, 0, S - .32, .1, .06, 8); K.rod(f, [0, S - .32, .12], [0, S - .35, .3], .018, 'metal', 6); K.rod(f, [0, S - .35, .3], [0, .4, .36], .008, 'glass', 5);
  const ring = (r, v) => Array.from({ length: 17 }, (_, i) => { const t = Math.PI * i / 16; return f.p(-Math.cos(t) * r, v, .1 + Math.sin(t) * r); }), R = [[1.02, -.3], [1.02, .42], [1.06, .42], [1.06, .55], [.84, .55], [.84, .3]].map(([r, v]) => ring(r, v)); B.grid('trim', R, R.map((q, j) => q.map((_, i) => [i * .2, j * .3])), c); B.poly('glass', ring(.86, .42), ring(1, 0).map((_, i) => [i * .1, 0]), [.05, .07, .08, .9], [0, 1, 0]);
  W.disc(782.75, -192.2, 1.1);
}
// Fountain of Praza de Cervantes: round basin, square pedestal with four spouts, and a fluted column carrying the writer's bust (5.9 m).
function fountain(B, K, W, c) {
  const [x, z] = FONTE, f = new Frame(B, [x, W.ground(x, z) - .05, z], [1, 0, 0], [0, 0, 1]); f.lathe('trim', [[2.1, 0], [2.1, .16], [1.72, .17], [1.62, .28], [1.62, .82], [1.74, .9], [1.76, 1.02], [1.46, 1.04], [1.42, .7]], 0, 0, 0, 24, c); f.lathe('glass', [[1.44, .84], [0, .84]], 0, 0, 0, 24, [.05, .07, .08, .9]);
  f.box('trim', -.62, 0, -.62, .62, 1.05, .62, c, ''); f.box('fine', -.46, 1.05, -.46, .46, 2.2, .46, c, ''); K.ring(f, -.46, .46, .46, 2.15, scale(CORNICE, .3), -.46); f.box('trim', -.4, 2.35, -.4, .4, 2.55, .4, c, ''); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { K.ball(f, a * .48, 1.62, b * .48, .15, 8); K.rod(f, [a * .5, 1.55, b * .5], [a * .78, 1.5, b * .78], .02, 'metal', 5); }
  f.lathe('trim', [[.33, 2.55], [.34, 2.65], [.27, 2.75], [.26, 3.4], [.23, 4.75], [.28, 4.8], [.25, 4.86], [.36, 5.02], [.36, 5.1], [0, 5.1]], 0, 0, 0, 16, c); for (let i = 0; i < 12; i++) { const a = Math.PI * i / 6; K.rod(f, [Math.cos(a) * .262, 2.85, Math.sin(a) * .262], [Math.cos(a) * .232, 4.7, Math.sin(a) * .232], .024, 'trim', 4); }
  f.lathe('carved', [[.2, 5.1], [.16, 5.2], [.31, 5.34], [.3, 5.48], [.12, 5.58], [.1, 5.64]], 0, 0, 0, 12, c); f.lathe('trim', [[.12, 5.56], [.23, 5.6], [.23, 5.63], [.1, 5.66]], 0, 0, 0, 12, c); K.ball(f, 0, 5.78, 0, .135, 10, 1.25); W.disc(x, z, 1.9);
}
