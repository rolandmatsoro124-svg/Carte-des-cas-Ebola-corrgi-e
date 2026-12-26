var wms_layers = [];

var format_BUTEMBO_0 = new ol.format.GeoJSON();
var features_BUTEMBO_0 = format_BUTEMBO_0.readFeatures(json_BUTEMBO_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BUTEMBO_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BUTEMBO_0.addFeatures(features_BUTEMBO_0);
var lyr_BUTEMBO_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BUTEMBO_0, 
                style: style_BUTEMBO_0,
                popuplayertitle: 'BUTEMBO',
                interactive: true,
                title: '<img src="styles/legend/BUTEMBO_0.png" /> BUTEMBO'
            });

lyr_BUTEMBO_0.setVisible(true);
var layersList = [lyr_BUTEMBO_0];
lyr_BUTEMBO_0.set('fieldAliases', {'zonesante': 'zonesante', 'Cas_confir': 'Cas_confir', 'Deces': 'Deces', 'Cas_gueris': 'Cas_gueris', });
lyr_BUTEMBO_0.set('fieldImages', {'zonesante': '', 'Cas_confir': '', 'Deces': '', 'Cas_gueris': '', });
lyr_BUTEMBO_0.set('fieldLabels', {'pays': 'no label', 'iso3': 'no label', 'province': 'no label', 'prov_uid': 'no label', 'antenne': 'no label', 'zonesante': 'header label - always visible', 'zs_uid': 'no label', 'date': 'no label', 'edit_par': 'hidden field', 'source_acr': 'header label - always visible', 'grid3id': 'no label', 'sourceid': 'no label', 'Cas_confir': 'header label - always visible', 'Deces': 'header label - always visible', 'Cas_gueris': 'header label - always visible', });
lyr_BUTEMBO_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});