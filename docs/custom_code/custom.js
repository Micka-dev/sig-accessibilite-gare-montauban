/* qgis2web custom JavaScript. Loaded after the generated map scripts. */

// Cadrage initial sur les anneaux, sauf si l'adresse contient déjà une position (#zoom/lat/lon)
if (!window.location.hash) {
    map.fitBounds(layer_Densitdelogementspartranchede500m_1.getBounds(), {
        paddingTopLeft: [20, 80],
        paddingBottomRight: [20, 70]
    });
}