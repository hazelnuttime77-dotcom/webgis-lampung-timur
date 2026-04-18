var wms_layers = [];

var format_KABUPATEN_LAMPUNG_TIMUR_FIX_0 = new ol.format.GeoJSON();
var features_KABUPATEN_LAMPUNG_TIMUR_FIX_0 = format_KABUPATEN_LAMPUNG_TIMUR_FIX_0.readFeatures(json_KABUPATEN_LAMPUNG_TIMUR_FIX_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KABUPATEN_LAMPUNG_TIMUR_FIX_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KABUPATEN_LAMPUNG_TIMUR_FIX_0.addFeatures(features_KABUPATEN_LAMPUNG_TIMUR_FIX_0);
var lyr_KABUPATEN_LAMPUNG_TIMUR_FIX_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KABUPATEN_LAMPUNG_TIMUR_FIX_0, 
                style: style_KABUPATEN_LAMPUNG_TIMUR_FIX_0,
                popuplayertitle: 'KABUPATEN_LAMPUNG_TIMUR_FIX',
                interactive: true,
                title: '<img src="styles/legend/KABUPATEN_LAMPUNG_TIMUR_FIX_0.png" /> KABUPATEN_LAMPUNG_TIMUR_FIX'
            });
var format_objekwisata_LampungTimur_1 = new ol.format.GeoJSON();
var features_objekwisata_LampungTimur_1 = format_objekwisata_LampungTimur_1.readFeatures(json_objekwisata_LampungTimur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_objekwisata_LampungTimur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_objekwisata_LampungTimur_1.addFeatures(features_objekwisata_LampungTimur_1);
var lyr_objekwisata_LampungTimur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_objekwisata_LampungTimur_1, 
                style: style_objekwisata_LampungTimur_1,
                popuplayertitle: 'objekwisata_LampungTimur',
                interactive: true,
                title: '<img src="styles/legend/objekwisata_LampungTimur_1.png" /> objekwisata_LampungTimur'
            });

lyr_KABUPATEN_LAMPUNG_TIMUR_FIX_0.setVisible(true);lyr_objekwisata_LampungTimur_1.setVisible(true);
var layersList = [lyr_KABUPATEN_LAMPUNG_TIMUR_FIX_0,lyr_objekwisata_LampungTimur_1];
lyr_KABUPATEN_LAMPUNG_TIMUR_FIX_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_objekwisata_LampungTimur_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Name': 'Name', 'Deskripsi': 'Deskripsi', 'Biaya': 'Biaya', 'Jam OP': 'Jam OP', 'Foto': 'Foto', });
lyr_KABUPATEN_LAMPUNG_TIMUR_FIX_0.set('fieldImages', {'OBJECTID': '', 'KDPKAB': '', 'KDPPUM': '', 'WADMKK': '', 'WADMPR': '', 'METADATA': '', 'UPDATED': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_objekwisata_LampungTimur_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Name': 'TextEdit', 'Deskripsi': 'TextEdit', 'Biaya': 'TextEdit', 'Jam OP': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_KABUPATEN_LAMPUNG_TIMUR_FIX_0.set('fieldLabels', {'OBJECTID': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_objekwisata_LampungTimur_1.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Name': 'inline label - always visible', 'Deskripsi': 'inline label - always visible', 'Biaya': 'inline label - always visible', 'Jam OP': 'inline label - always visible', 'Foto': 'inline label - always visible', });
lyr_objekwisata_LampungTimur_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});