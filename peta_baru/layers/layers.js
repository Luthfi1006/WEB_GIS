var wms_layers = [];
var meanDensity = 2016.95;
var meanStudents = 1680.58;

var quadrantLabels = {
    I: 'Kuadran I (Tinggi–Tinggi)',
    II: 'Kuadran II (Tinggi–Rendah)',
    III: 'Kuadran III (Rendah–Rendah)',
    IV: 'Kuadran IV (Rendah–Tinggi)'
};

var quadrantColors = {
    I: 'rgba(16, 185, 129, 0.88)',
    II: 'rgba(244, 63, 94, 0.88)',
    III: 'rgba(59, 130, 246, 0.88)',
    IV: 'rgba(245, 158, 11, 0.88)'
};

var densityClasses = [
    { min: 185, max: 614, label: 'Sangat Rendah', range: '185 – 614', color: 'rgba(13, 8, 135, 0.88)' },
    { min: 615, max: 1106, label: 'Rendah', range: '615 – 1.106', color: 'rgba(126, 3, 168, 0.88)' },
    { min: 1107, max: 2119, label: 'Sedang', range: '1.107 – 2.119', color: 'rgba(203, 71, 120, 0.88)' },
    { min: 2120, max: 2937, label: 'Tinggi', range: '2.120 – 2.937', color: 'rgba(248, 149, 65, 0.88)' },
    { min: 2938, max: 5095, label: 'Sangat Tinggi', range: '2.938 – 5.095', color: 'rgba(240, 249, 33, 0.88)' }
];

var studentClasses = [
    { min: 381, max: 483, label: 'Sangat Rendah', range: '381 – 483', color: 'rgba(237, 248, 251, 0.90)' },
    { min: 484, max: 1516, label: 'Rendah', range: '484 – 1.516', color: 'rgba(179, 205, 227, 0.90)' },
    { min: 1517, max: 2052, label: 'Sedang', range: '1.517 – 2.052', color: 'rgba(140, 150, 198, 0.90)' },
    { min: 2053, max: 3020, label: 'Tinggi', range: '2.053 – 3.020', color: 'rgba(136, 86, 167, 0.90)' },
    { min: 3021, max: 3535, label: 'Sangat Tinggi', range: '3.021 – 3.535', color: 'rgba(129, 15, 124, 0.92)' }
];

function computeQuadrant(density, students) {
    if (density > meanDensity && students > meanStudents) return 'I';
    if (density > meanDensity && students <= meanStudents) return 'II';
    if (density <= meanDensity && students <= meanStudents) return 'III';
    return 'IV';
}

function classifyValue(value, classes) {
    for (var i = 0; i < classes.length; i++) {
        if (value >= classes[i].min && value <= classes[i].max) {
            return classes[i];
        }
    }
    return classes[classes.length - 1];
}

var lyr_Perbandingan_0 = new ol.layer.Tile({
    title: 'Esri World Topographic Map',
    type: 'base',
    opacity: 1.0,
    source: new ol.source.XYZ({
        attributions: [new ol.Attribution({ html: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> — Sources: Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap contributors' })],
        maxZoom: 19,
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
    })
});

var format_Pekalongan = new ol.format.GeoJSON();
var features_Pekalongan = format_Pekalongan.readFeatures(json_Peta_Penduduk_1, {
    dataProjection: 'EPSG:4326',
    featureProjection: 'EPSG:4326'
});

features_Pekalongan.forEach(function(feature) {
    var density = Number(feature.get('Kepadatan'));
    var students = Number(feature.get('murid'));
    feature.set('kepadatanNum', density);
    feature.set('muridNum', students);
    feature.set('kuadran', computeQuadrant(density, students));
});

var vectorSource_Pekalongan = new ol.source.Vector({ features: features_Pekalongan });
window.focusedKecamatan = null;
window.activeQuadrantFilter = null;

function buildPolygonStyle(feature, fillColor, options) {
    var label = feature.get('WADMKC') ? String(feature.get('WADMKC')) : '';
    var isFocused = Boolean(window.focusedKecamatan && label.toLowerCase() === String(window.focusedKecamatan).toLowerCase());
    var isMuted = Boolean(options && options.muted);
    return new ol.style.Style({
        zIndex: isFocused ? 10 : isMuted ? 1 : 2,
        stroke: new ol.style.Stroke({
            color: isFocused ? '#ffffff' : isMuted ? 'rgba(148, 163, 184, 0.35)' : 'rgba(15, 23, 42, 0.9)',
            width: isFocused ? 3 : isMuted ? 0.8 : 1.2
        }),
        fill: new ol.style.Fill({ color: isMuted ? 'rgba(15, 23, 42, 0.25)' : fillColor }),
        text: new ol.style.Text({
            text: label,
            font: isFocused ? '700 11px "Segoe UI", sans-serif' : '600 10px "Segoe UI", sans-serif',
            fill: new ol.style.Fill({ color: isMuted ? 'rgba(203, 213, 225, 0.45)' : '#0f172a' }),
            stroke: new ol.style.Stroke({ color: isMuted ? 'rgba(15, 23, 42, 0.5)' : 'rgba(255, 255, 255, 0.92)', width: isFocused ? 4 : 3 })
        })
    });
}

var lyr_Peta_Penduduk_1 = new ol.layer.Vector({
    declutter: true,
    source: vectorSource_Pekalongan,
    style: function(feature) {
        var cls = classifyValue(feature.get('kepadatanNum'), densityClasses);
        return buildPolygonStyle(feature, cls.color);
    },
    title: 'Kepadatan Penduduk'
});

var lyr_Peta_Murid_2 = new ol.layer.Vector({
    declutter: true,
    source: vectorSource_Pekalongan,
    style: function(feature) {
        var cls = classifyValue(feature.get('muridNum'), studentClasses);
        return buildPolygonStyle(feature, cls.color);
    },
    title: 'Jumlah Murid SMP'
});

var lyr_Peta_Kuadran_3 = new ol.layer.Vector({
    declutter: true,
    source: vectorSource_Pekalongan,
    style: function(feature) {
        var q = feature.get('kuadran');
        var muted = Boolean(window.activeQuadrantFilter && q !== window.activeQuadrantFilter);
        return buildPolygonStyle(feature, quadrantColors[q] || 'rgba(100, 116, 139, 0.85)', { muted: muted });
    },
    title: 'Klasifikasi Kuadran'
});

window.refreshMapStyles = function() {
    lyr_Peta_Penduduk_1.changed();
    lyr_Peta_Murid_2.changed();
    lyr_Peta_Kuadran_3.changed();
};

lyr_Perbandingan_0.setVisible(true);
lyr_Peta_Penduduk_1.setVisible(true);
lyr_Peta_Murid_2.setVisible(false);
lyr_Peta_Kuadran_3.setVisible(false);

var layersList = [lyr_Perbandingan_0, lyr_Peta_Penduduk_1, lyr_Peta_Murid_2, lyr_Peta_Kuadran_3];
