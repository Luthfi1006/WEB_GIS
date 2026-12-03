// Validated BPS Kabupaten Pekalongan 2024 values from Table 3.
const dataKecamatan = [
    { no: 1, nama: 'Kandangserang', kepadatan: 614, murid: 1050, kuadran: 'III' },
    { no: 2, nama: 'Paninggaran', kepadatan: 483, murid: 1020, kuadran: 'III' },
    { no: 3, nama: 'Lebakbarang', kepadatan: 199, murid: 402, kuadran: 'III' },
    { no: 4, nama: 'Petungkriyono', kepadatan: 185, murid: 381, kuadran: 'III' },
    { no: 5, nama: 'Talun', kepadatan: 560, murid: 483, kuadran: 'III' },
    { no: 6, nama: 'Doro', kepadatan: 709, murid: 1058, kuadran: 'III' },
    { no: 7, nama: 'Karanganyar', kepadatan: 773, murid: 1154, kuadran: 'III' },
    { no: 8, nama: 'Kajen', kepadatan: 1056, murid: 3152, kuadran: 'IV' },
    { no: 9, nama: 'Kesesi', kepadatan: 1106, murid: 2052, kuadran: 'IV' },
    { no: 10, nama: 'Sragi', kepadatan: 2068, murid: 3020, kuadran: 'I' },
    { no: 11, nama: 'Siwalan', kepadatan: 1651, murid: 1241, kuadran: 'III' },
    { no: 12, nama: 'Bojong', kepadatan: 1986, murid: 2572, kuadran: 'IV' },
    { no: 13, nama: 'Wonopringgo', kepadatan: 2666, murid: 2903, kuadran: 'I' },
    { no: 14, nama: 'Kedungwuni', kepadatan: 4550, murid: 3535, kuadran: 'I' },
    { no: 15, nama: 'Karangdadap', kepadatan: 2119, murid: 1427, kuadran: 'II' },
    { no: 16, nama: 'Buaran', kepadatan: 5095, murid: 1169, kuadran: 'II' },
    { no: 17, nama: 'Tirto', kepadatan: 4504, murid: 1516, kuadran: 'II' },
    { no: 18, nama: 'Wiradesa', kepadatan: 5061, murid: 1937, kuadran: 'I' },
    { no: 19, nama: 'Wonokerto', kepadatan: 2937, murid: 1859, kuadran: 'I' }
];

const quadrantInfo = {
    I: { label: 'Kuadran I · Tinggi–Tinggi', className: 'quadrant-i', color: '#34d399' },
    II: { label: 'Kuadran II · Tinggi–Rendah', className: 'quadrant-ii', color: '#fb7185' },
    III: { label: 'Kuadran III · Rendah–Rendah', className: 'quadrant-iii', color: '#60a5fa' },
    IV: { label: 'Kuadran IV · Rendah–Tinggi', className: 'quadrant-iv', color: '#fbbf24' }
};
const meanDensity = 2016.95;
const meanStudents = 1680.58;
const formatNumber = value => Number(value).toLocaleString('id-ID');
let pendingMapFocusName = '';
let mapIframeLoaded = false;

 document.addEventListener('DOMContentLoaded', () => {
    initSummaryStats();
    initCharts();
    initTable(dataKecamatan);
    initTableInteractions();
    initQuadrantChips();
    initSearchFilter();
    initScrollSpy();
    initInteractiveFeedback();
    initMapBridge();
});

function initMapBridge() {
    const mapFrame = document.querySelector('.map-frame-holder iframe');
    if (!mapFrame) return;

    mapFrame.addEventListener('load', () => {
        mapIframeLoaded = true;
        if (pendingMapFocusName) {
            mapFrame.contentWindow?.postMessage({ type: 'focus-kecamatan', name: pendingMapFocusName }, '*');
            pendingMapFocusName = '';
        }
    });

    window.addEventListener('message', event => {
        if (event.data?.type === 'map-ready') {
            mapIframeLoaded = true;
            if (pendingMapFocusName) {
                mapFrame.contentWindow?.postMessage({ type: 'focus-kecamatan', name: pendingMapFocusName }, '*');
                pendingMapFocusName = '';
            }
        }
    });
}

function focusKecamatanOnMap(name) {
    if (!name) return;
    const mapSection = document.getElementById('peta');
    const mapFrame = document.querySelector('.map-frame-holder iframe');
    if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!mapFrame || !mapFrame.contentWindow) return;

    pendingMapFocusName = name;
    mapFrame.contentWindow.postMessage({ type: 'focus-kecamatan', name }, '*');
    if (mapIframeLoaded) pendingMapFocusName = '';
}

function initQuadrantChips() {
    document.querySelectorAll('.quadrant-chip[data-kecamatan]').forEach(chip => {
        chip.addEventListener('click', () => {
            focusKecamatanOnMap(chip.dataset.kecamatan);
        });
    });
}

function initInteractiveFeedback() {
    const interactiveElements = document.querySelectorAll('.btn, .btn-nav-action, .nav-link, .map-fullscreen-link, .btn-table-export, .footer-dev-link, .quadrant-chip, .stat-card, .academic-item, .analysis-summary-card, .chart-card, .scope-pill, .quadrant-detail-card, .finding-card');

    interactiveElements.forEach(element => {
        if (!element.matches('a, button') && !element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }

        element.addEventListener('click', () => {
            element.classList.add('is-clicked');
            window.setTimeout(() => element.classList.remove('is-clicked'), 220);
        });

        if (!element.matches('a, button')) {
            element.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    element.click();
                }
            });
        }
    });
}

function initSummaryStats() {
    const totalStudents = dataKecamatan.reduce((total, item) => total + item.murid, 0);
    const values = {
        'stat-kecamatan': formatNumber(dataKecamatan.length),
        'stat-murid': formatNumber(totalStudents),
        'stat-kepadatan': formatNumber(meanDensity),
        'stat-rata-murid': formatNumber(meanStudents)
    };
    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });
}

function initCharts() {
    const barCanvas = document.getElementById('barChart');
    if (barCanvas) {
        new Chart(barCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: dataKecamatan.map(item => item.nama),
                datasets: [
                    { label: 'Murid SMP', data: dataKecamatan.map(item => item.murid), yAxisID: 'y', backgroundColor: 'rgba(16, 185, 129, 0.78)', borderColor: '#10b981', borderWidth: 1, borderRadius: 5 },
                    { label: 'Kepadatan (jiwa/km²)', data: dataKecamatan.map(item => item.kepadatan), yAxisID: 'y1', backgroundColor: 'rgba(244, 63, 94, 0.75)', borderColor: '#f43f5e', borderWidth: 1, borderRadius: 5 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { labels: { color: '#e2e8f0' } }, tooltip: { callbacks: { label: context => `${context.dataset.label}: ${formatNumber(context.parsed.y)}` } } },
                scales: {
                    x: { ticks: { color: '#94a3b8', maxRotation: 55, minRotation: 45 }, grid: { display: false } },
                    y: { type: 'linear', position: 'left', title: { display: true, text: 'Murid SMP', color: '#34d399' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                    y1: { type: 'linear', position: 'right', title: { display: true, text: 'Jiwa/km²', color: '#fb7185' }, ticks: { color: '#94a3b8' }, grid: { drawOnChartArea: false } }
                }
            }
        });
    }

    const scatterCanvas = document.getElementById('scatterChart');
    if (scatterCanvas) {
        const quadrantOrder = ['I', 'II', 'III', 'IV'];
        const dataSets = quadrantOrder.map(code => ({
            label: quadrantInfo[code].label,
            data: dataKecamatan.filter(item => item.kuadran === code).map(item => ({ x: item.kepadatan, y: item.murid, nama: item.nama })),
            backgroundColor: quadrantInfo[code].color,
            pointRadius: 6,
            pointHoverRadius: 8
        }));
        dataSets.push(
            { label: 'Rata-rata kepadatan', data: [{ x: meanDensity, y: 0 }, { x: meanDensity, y: 4000 }], type: 'line', borderColor: '#cbd5e1', borderDash: [7, 5], borderWidth: 1.5, pointRadius: 0, fill: false },
            { label: 'Rata-rata murid', data: [{ x: 0, y: meanStudents }, { x: 5500, y: meanStudents }], type: 'line', borderColor: '#f8fafc', borderDash: [3, 5], borderWidth: 1.5, pointRadius: 0, fill: false }
        );
        new Chart(scatterCanvas.getContext('2d'), {
            type: 'scatter', data: { datasets: dataSets },
            options: {
                responsive: true, maintainAspectRatio: false,
                onHover: (event, elements) => {
                    const target = event.native?.target;
                    if (!target) return;
                    const point = elements[0] && dataSets[elements[0].datasetIndex]?.data[elements[0].index];
                    target.style.cursor = point?.nama ? 'pointer' : 'default';
                },
                onClick: (_event, elements) => {
                    const active = elements[0];
                    if (!active) return;
                    const point = dataSets[active.datasetIndex]?.data[active.index];
                    if (point?.nama) focusKecamatanOnMap(point.nama);
                },
                plugins: {
                    legend: { labels: { color: '#e2e8f0', filter: item => !item.text.startsWith('Rata-rata') } },
                    tooltip: { callbacks: { title: items => items[0].raw.nama || items[0].dataset.label, label: context => context.raw.nama ? [`Kepadatan: ${formatNumber(context.raw.x)} jiwa/km²`, `Murid SMP: ${formatNumber(context.raw.y)}`] : context.dataset.label } }
                },
                scales: {
                    x: { min: 0, max: 5500, title: { display: true, text: 'Kepadatan Penduduk (jiwa/km²)', color: '#cbd5e1' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                    y: { min: 0, max: 4000, title: { display: true, text: 'Jumlah Murid SMP', color: '#cbd5e1' }, ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
                }
            }
        });
    }

    const doughnutCanvas = document.getElementById('doughnutChart');
    if (doughnutCanvas) {
        const counts = ['I', 'II', 'III', 'IV'].map(code => dataKecamatan.filter(item => item.kuadran === code).length);
        new Chart(doughnutCanvas.getContext('2d'), {
            type: 'doughnut',
            data: { labels: ['Kuadran I · Tinggi–Tinggi', 'Kuadran II · Tinggi–Rendah', 'Kuadran III · Rendah–Rendah', 'Kuadran IV · Rendah–Tinggi'], datasets: [{ data: counts, backgroundColor: ['#34d399', '#fb7185', '#60a5fa', '#fbbf24'], borderColor: '#121829', borderWidth: 4 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#e2e8f0', padding: 14 } }, tooltip: { callbacks: { label: context => `${context.label}: ${context.parsed} kecamatan (${(context.parsed / dataKecamatan.length * 100).toFixed(2).replace('.', ',')}%)` } } } }
        });
    }
}

function initTable(data) {
    const tbody = document.getElementById('table-body');
    if (!tbody) return;
    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="table-empty">Tidak ada kecamatan yang sesuai dengan filter.</td></tr>';
        return;
    }
    tbody.innerHTML = data.map((item, index) => {
        const quadrant = quadrantInfo[item.kuadran];
        return `<tr class="table-row-interactive" data-kecamatan="${item.nama}" tabindex="0" aria-label="Fokuskan Kecamatan ${item.nama} di peta">
            <td class="table-number">${index + 1}</td>
            <td class="table-name">${item.nama}<span class="table-name-hint" aria-hidden="true"><i class="fa-solid fa-location-crosshairs"></i></span></td>
            <td>${formatNumber(item.kepadatan)}</td>
            <td>${formatNumber(item.murid)}</td>
            <td><span class="quadrant-badge ${quadrant.className}">${quadrant.label}</span></td>
        </tr>`;
    }).join('');
}

function initTableInteractions() {
    const tbody = document.getElementById('table-body');
    if (!tbody) return;

    const triggerRowFocus = row => {
        if (!row) return;
        row.classList.add('is-clicked');
        window.setTimeout(() => row.classList.remove('is-clicked'), 220);
        focusKecamatanOnMap(row.dataset.kecamatan);
    };

    tbody.addEventListener('click', event => {
        triggerRowFocus(event.target.closest('tr[data-kecamatan]'));
    });

    tbody.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const row = event.target.closest('tr[data-kecamatan]');
        if (!row) return;
        event.preventDefault();
        triggerRowFocus(row);
    });
}

function initSearchFilter() {
    const searchInput = document.getElementById('tableSearch');
    const quadrantFilter = document.getElementById('quadrantFilter');
    if (!searchInput || !quadrantFilter) return;
    const filterTable = () => {
        const keyword = searchInput.value.toLocaleLowerCase('id-ID').trim();
        const selectedQuadrant = quadrantFilter.value;
        const filtered = dataKecamatan.filter(item => item.nama.toLocaleLowerCase('id-ID').includes(keyword) && (!selectedQuadrant || item.kuadran === selectedQuadrant));
        initTable(filtered);
    };
    searchInput.addEventListener('input', filterTable);
    quadrantFilter.addEventListener('change', filterTable);
}

function initScrollSpy() {
    const sections = document.querySelectorAll('header[id], section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 100) current = section.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }, { passive: true });
}
