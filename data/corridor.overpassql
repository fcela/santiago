[out:json][timeout:170][bbox:42.8735,-8.5540,42.8960,-8.4890];
(
  way[building]; relation[building];
  way["building:part"]; relation["building:part"];
  way[highway]; relation[highway][type=multipolygon];
  way[landuse]; relation[landuse][type=multipolygon];
  way[leisure]; way[natural]; relation[natural][type=multipolygon];
  way[amenity~"^(parking|place_of_worship|marketplace|fountain)$"];
  way[barrier~"^(wall|fence|hedge|retaining_wall|city_wall)$"];
  way[waterway]; way[man_made]; way[historic];
  way[bridge]; way["area:highway"];
  node[natural=tree]; node[historic]; node[tourism]; node[amenity]; node[shop];
  node[highway~"^(street_lamp|crossing|traffic_signals|bus_stop|milestone)$"];
  node[barrier]; node[man_made]; node[information];
  relation[route=hiking];
);
out body geom;
