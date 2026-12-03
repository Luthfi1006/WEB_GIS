var container = document.getElementById('popup');
var content = document.getElementById('popup-content');
var closer = document.getElementById('popup-closer');
var overlayPopup = new ol.Overlay({ element: container, positioning: 'bottom-center', offset: [0, -12], autoPan: false });
ol.proj.get('EPSG:4326').setExtent([-180, -90, 180, 90]);
var pinnedKecamatan = null;

closer.onclick = function() {
    pinnedKecamatan = null;
    window.focusedKecamatan = null;
    if (window.refreshMapStyles) window.refreshMapStyles();
    var jumpSelect = document.getElementById('kecamatan-jump');
    if (jumpSelect) jumpSelect.value = '';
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

function getFeatureCenterCoordinate(feature) {
    var geometry = feature.getGeometry();
    if (!geometry) return null;
    var type = geometry.getType();
    if (type === 'Polygon') return geometry.getInteriorPoint().getCoordinates();
    if (type === 'MultiPolygon') {
        var polygons = geometry.getPolygons();
        if (polygons.length > 0) {
            var largest = polygons.reduce(function(best, poly) {
                return poly.getArea() > best.getArea() ? poly : best;
            }, polygons[0]);
            return largest.getInteriorPoint().getCoordinates();
        }
    }
    return ol.extent.getCenter(geometry.getExtent());
}

function syncKecamatanSelect(name) {
    var jumpSelect = document.getElementById('kecamatan-jump');
    if (jumpSelect) jumpSelect.value = name || '';
}

window.clearMapFocus = function() {
    pinnedKecamatan = null;
    window.focusedKecamatan = null;
    syncKecamatanSelect('');
    if (window.refreshMapStyles) window.refreshMapStyles();
    container.style.display = 'none';
};

window.focusKecamatan = function(name) {
    if (!name) {
        window.clearMapFocus();
        return;
    }
    var targetName = String(name).trim().toLowerCase();
    var feature = features_Pekalongan.find(function(candidate) {
        return String(candidate.get('WADMKC') || '').trim().toLowerCase() === targetName;
    });
    if (!feature) return;

    var officialName = String(feature.get('WADMKC'));
    pinnedKecamatan = officialName;
    window.focusedKecamatan = officialName;
    syncKecamatanSelect(officialName);
    if (window.refreshMapStyles) window.refreshMapStyles();

    var geometry = feature.getGeometry();
    if (geometry) {
        map.getView().fit(geometry.getExtent(), {
            size: map.getSize(),
            padding: window.innerWidth <= 600 ? [180, 24, 140, 24] : [72, 260, 72, 72],
            maxZoom: 13,
            duration: 500
        });
    }
    var centerCoord = getFeatureCenterCoordinate(feature);
    if (centerCoord) renderFeaturePopup(feature, centerCoord, getActiveLayer());
};

map.on('singleclick', function(event) {
    var activeLayer = getActiveLayer();
    var feature = getFeatureAtPixel(event.pixel, activeLayer);
    if (feature) {
        var officialName = String(feature.get('WADMKC'));
        pinnedKecamatan = officialName;
        window.focusedKecamatan = officialName;
        syncKecamatanSelect(officialName);
        if (window.refreshMapStyles) window.refreshMapStyles();
        renderFeaturePopup(feature, event.coordinate, activeLayer);
    } else {
        window.clearMapFocus();
    }
});

map.on('pointermove', function(event) {
    if (event.dragging) return;
    var target = event.originalEvent && event.originalEvent.target;
    if (target && container.contains(target)) return;

    var activeLayer = getActiveLayer();
    var feature = getFeatureAtPixel(event.pixel, activeLayer);
    map.getTargetElement().style.cursor = feature ? 'pointer' : '';
    if (feature) {
        renderFeaturePopup(feature, event.coordinate, activeLayer);
    } else if (!pinnedKecamatan) {
        container.style.display = 'none';
    }
});

map.getInteractions().getArray().forEach(function(interaction) {
    if (interaction instanceof ol.interaction.MouseWheelZoom) interaction.D = 220;
    if (interaction instanceof ol.interaction.DoubleClickZoom) interaction.v = 220;
});

window.addEventListener('message', function(event) {
    var payload = event.data;
    if (payload && payload.type === 'focus-kecamatan' && typeof payload.name === 'string') {
        window.focusKecamatan(payload.name);
    }
});

if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: 'map-ready' }, '*');
}
