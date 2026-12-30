import{geoOrthographic,geoPath,geoGraticule10,geoInterpolate,geoDistance}from'd3-geo';import{feature}from'topojson-client';import w from'world-atlas/land-50m.json';
window.G={geoOrthographic,geoPath,grat:geoGraticule10(),geoInterpolate,geoDistance,land:feature(w,w.objects.land)};
