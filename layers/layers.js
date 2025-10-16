var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Confinicomunali_3 = new ol.format.GeoJSON();
var features_Confinicomunali_3 = format_Confinicomunali_3.readFeatures(json_Confinicomunali_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Confinicomunali_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Confinicomunali_3.addFeatures(features_Confinicomunali_3);
var lyr_Confinicomunali_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Confinicomunali_3, 
                style: style_Confinicomunali_3,
                popuplayertitle: 'Confini comunali',
                interactive: true,
                title: '<img src="styles/legend/Confinicomunali_3.png" /> Confini comunali'
            });
var format_C986_ACCESSI_20251006_4 = new ol.format.GeoJSON();
var features_C986_ACCESSI_20251006_4 = format_C986_ACCESSI_20251006_4.readFeatures(json_C986_ACCESSI_20251006_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_C986_ACCESSI_20251006_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_C986_ACCESSI_20251006_4.addFeatures(features_C986_ACCESSI_20251006_4);
var lyr_C986_ACCESSI_20251006_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_C986_ACCESSI_20251006_4, 
                style: style_C986_ACCESSI_20251006_4,
                popuplayertitle: 'C986_ACCESSI_20251006',
                interactive: true,
                title: '<img src="styles/legend/C986_ACCESSI_20251006_4.png" /> C986_ACCESSI_20251006'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_Confinicomunali_3.setVisible(true);lyr_C986_ACCESSI_20251006_4.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_OSMStandard_1,lyr_GoogleSatellite_2,lyr_Confinicomunali_3,lyr_C986_ACCESSI_20251006_4];
lyr_Confinicomunali_3.set('fieldAliases', {'COD_RIP': 'COD_RIP', 'COD_REG': 'COD_REG', 'COD_PROV': 'COD_PROV', 'COD_CM': 'COD_CM', 'COD_UTS': 'COD_UTS', 'PRO_COM': 'PRO_COM', 'PRO_COM_T': 'PRO_COM_T', 'COMUNE': 'COMUNE', 'COMUNE_A': 'COMUNE_A', 'CC_UTS': 'CC_UTS', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_C986_ACCESSI_20251006_4.set('fieldAliases', {'CODICE_COMUNE': 'CODICE_COMUNE', 'PROGR_NAZIONALE': 'PROGR_NAZIONALE', 'PROGR_STRADA': 'PROGR_STRADA', 'CODICE_COMUNALE': 'CODICE_COMUNALE', 'PROGR_CIVICO': 'PROGR_CIVICO', 'CIVICO': 'CIVICO', 'ESPONENTE': 'ESPONENTE', 'SPECIFICITA': 'SPECIFICITA', 'SISTEMA_METRICO': 'SISTEMA_METRICO', 'PROGRESSIVO_SNC': 'PROGRESSIVO_SNC', 'SEZIONE_DI_CENSIMENTO': 'SEZIONE_DI_CENSIMENTO', 'NUM_INTERNI': 'NUM_INTERNI', 'ISOLATO': 'ISOLATO', 'CODICE_CIVICO_COMUNALE': 'CODICE_CIVICO_COMUNALE', 'NON_CONFORMITA': 'NON_CONFORMITA', 'COORDINATA_X': 'COORDINATA_X', 'COORDINATA_Y': 'COORDINATA_Y', 'COORDINATA_Z': 'COORDINATA_Z', 'FLAG_VALIDAZIONE': 'FLAG_VALIDAZIONE', 'METODO': 'METODO', 'DATA_VALIDITA_AMMINISTRATIVA': 'DATA_VALIDITA_AMMINISTRATIVA', });
lyr_Confinicomunali_3.set('fieldImages', {'COD_RIP': 'TextEdit', 'COD_REG': 'TextEdit', 'COD_PROV': 'TextEdit', 'COD_CM': 'TextEdit', 'COD_UTS': 'TextEdit', 'PRO_COM': 'TextEdit', 'PRO_COM_T': 'TextEdit', 'COMUNE': 'TextEdit', 'COMUNE_A': 'TextEdit', 'CC_UTS': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_C986_ACCESSI_20251006_4.set('fieldImages', {'CODICE_COMUNE': 'TextEdit', 'PROGR_NAZIONALE': 'Range', 'PROGR_STRADA': 'Range', 'CODICE_COMUNALE': 'Range', 'PROGR_CIVICO': 'Range', 'CIVICO': 'Range', 'ESPONENTE': 'TextEdit', 'SPECIFICITA': 'TextEdit', 'SISTEMA_METRICO': 'Range', 'PROGRESSIVO_SNC': 'TextEdit', 'SEZIONE_DI_CENSIMENTO': 'Range', 'NUM_INTERNI': 'CheckBox', 'ISOLATO': 'TextEdit', 'CODICE_CIVICO_COMUNALE': 'TextEdit', 'NON_CONFORMITA': 'TextEdit', 'COORDINATA_X': 'TextEdit', 'COORDINATA_Y': 'TextEdit', 'COORDINATA_Z': 'TextEdit', 'FLAG_VALIDAZIONE': 'CheckBox', 'METODO': 'Range', 'DATA_VALIDITA_AMMINISTRATIVA': 'TextEdit', });
lyr_Confinicomunali_3.set('fieldLabels', {'COD_RIP': 'hidden field', 'COD_REG': 'hidden field', 'COD_PROV': 'hidden field', 'COD_CM': 'hidden field', 'COD_UTS': 'hidden field', 'PRO_COM': 'hidden field', 'PRO_COM_T': 'hidden field', 'COMUNE': 'hidden field', 'COMUNE_A': 'hidden field', 'CC_UTS': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_C986_ACCESSI_20251006_4.set('fieldLabels', {'CODICE_COMUNE': 'inline label - always visible', 'PROGR_NAZIONALE': 'inline label - always visible', 'PROGR_STRADA': 'inline label - always visible', 'CODICE_COMUNALE': 'inline label - always visible', 'PROGR_CIVICO': 'inline label - always visible', 'CIVICO': 'inline label - always visible', 'ESPONENTE': 'inline label - always visible', 'SPECIFICITA': 'inline label - always visible', 'SISTEMA_METRICO': 'inline label - always visible', 'PROGRESSIVO_SNC': 'inline label - always visible', 'SEZIONE_DI_CENSIMENTO': 'inline label - always visible', 'NUM_INTERNI': 'inline label - always visible', 'ISOLATO': 'inline label - always visible', 'CODICE_CIVICO_COMUNALE': 'inline label - always visible', 'NON_CONFORMITA': 'inline label - always visible', 'COORDINATA_X': 'inline label - always visible', 'COORDINATA_Y': 'inline label - always visible', 'COORDINATA_Z': 'inline label - always visible', 'FLAG_VALIDAZIONE': 'inline label - always visible', 'METODO': 'inline label - always visible', 'DATA_VALIDITA_AMMINISTRATIVA': 'inline label - always visible', });
lyr_C986_ACCESSI_20251006_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});