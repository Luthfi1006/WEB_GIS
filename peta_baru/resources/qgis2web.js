var container = document.getElementById('popup');
var content = document.getElementById('popup-content');
var closer = document.getElementById('popup-closer');
var overlayPopup = new ol.Overlay({ element: container, positioning: 'bottom-center', offset: [0, -12], autoPan: false });
ol.proj.get('EPSG:4326').setExtent([-180, -90, 180, 90]);
closer.onclick = function() {
    container.style.display = 'none';
    closer.blur();
    return false;
};

var map = new ol.Map({
    controls: ol.control.defaults({ attribution: false }).extend([new ol.control.Attribution({ collapsible: false })]),
    target: document.getElementById('map'),
    overlays: [overlayPopup],
    layers: layersList,
    view: new ol.View({
        maxZoom: 18,
        minZoom: 6,
        projection: 'EPSG:4326',
        center: [109.64, -7.04],
        zoom: 11
    })
});
map.getView().fit(vectorSource_Pekalongan.getExtent(), {
    size: map.getSize(),
    padding: [32, 32, 32, 32]
});

function escapePopupValue(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function(character) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
}

function formatPopupNumber(value) {
    return Number(value).toLocaleString('id-ID');
}

function popupRow(label, value) {
    return '<div class="popup-row"><span>' + label + '</span><strong>' + value + '</strong></div>';
}

function renderFeaturePopup(feature, coordinate, layer) {
    var name = escapePopupValue(feature.get('WADMKC'));
    var density = Number(feature.get('kepadatanNum'));
    var students = Number(feature.get('muridNum'));
    var quadrant = feature.get('kuadran');
    var html = '<div class="popup-heading">' + name + '</div>';
    if (layer === lyr_Peta_Penduduk_1) {
        var densityClass = classifyValue(density, densityClasses);
        html += popupRow('Kepadatan penduduk', formatPopupNumber(density) + ' jiwa/km²');
        html += popupRow('Kelas Natural Breaks', escapePopupValue(densityClass.label));
    } else if (layer === lyr_Peta_Murid_2) {
        var studentClass = classifyValue(students, studentClasses);
        html += popupRow('Jumlah murid SMP', formatPopupNumber(students) + ' murid');
        html += popupRow('Kelas Natural Breaks', escapePopupValue(studentClass.label));
    } else {
        html += '<div class="popup-quadrant" style="--quadrant-color:' + quadrantColors[quadrant] + '">' + escapePopupValue(quadrantLabels[quadrant]) + '</div>';
        html += popupRow('Kepadatan penduduk', formatPopupNumber(density) + ' jiwa/km²');
        html += popupRow('Jumlah murid SMP', formatPopupNumber(students) + ' murid');
        html += '<div class="popup-mean-note">Rata-rata: ' + formatPopupNumber(meanDensity) + ' jiwa/km² · ' + formatPopupNumber(meanStudents) + ' murid</div>';
    }
    content.innerHTML = html;
    container.style.display = 'block';
    overlayPopup.setPosition(coordinate);
}

function getActiveLayer() {
    if (window.activeMapLayer === 'murid') return lyr_Peta_Murid_2;
    if (window.activeMapLayer === 'kuadran') return lyr_Peta_Kuadran_3;
    return lyr_Peta_Penduduk_1;
}

function getFeatureAtPixel(pixel, layer) {
    return map.forEachFeatureAtPixel(pixel, function(candidate, candidateLayer) {
        return candidateLayer === layer ? candidate : undefined;
    });
}

map.on('singleclick', function(event) {
    var activeLayer = getActiveLayer();
    var feature = getFeatureAtPixel(event.pixel, activeLayer);
    if (feature) renderFeaturePopup(feature, event.coordinate, activeLayer);
    else container.style.display = 'none';
});

map.on('pointermove', function(event) {
    if (event.dragging) return;
    var target = event.originalEvent && event.originalEvent.target;
    if (target && container.contains(target)) return;

    var activeLayer = getActiveLayer();
    var feature = getFeatureAtPixel(event.pixel, activeLayer);
    map.getTargetElement().style.cursor = feature ? 'pointer' : '';
    if (feature) renderFeaturePopup(feature, event.coordinate, activeLayer);
    else container.style.display = 'none';
});

map.getInteractions().getArray().forEach(function(interaction) {
    if (interaction instanceof ol.interaction.MouseWheelZoom) interaction.D = 220;
    if (interaction instanceof ol.interaction.DoubleClickZoom) interaction.v = 220;
});
