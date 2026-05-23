var wms_layers = [];

        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: '<a href=""></a>',
                url: 'http://a.tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_Study_Area_1 = new ol.format.GeoJSON();
var features_Study_Area_1 = format_Study_Area_1.readFeatures(json_Study_Area_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Study_Area_1 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Study_Area_1.addFeatures(features_Study_Area_1);var lyr_Study_Area_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Study_Area_1, 
                style: style_Study_Area_1,
                title: '<img src="styles/legend/Study_Area_1.png" /> Study_Area'
            });var format_Buildings_2 = new ol.format.GeoJSON();
var features_Buildings_2 = format_Buildings_2.readFeatures(json_Buildings_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buildings_2 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Buildings_2.addFeatures(features_Buildings_2);var lyr_Buildings_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Buildings_2, 
                style: style_Buildings_2,
                title: '<img src="styles/legend/Buildings_2.png" /> Buildings'
            });var format_Juliana_Park_3 = new ol.format.GeoJSON();
var features_Juliana_Park_3 = format_Juliana_Park_3.readFeatures(json_Juliana_Park_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Juliana_Park_3 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Juliana_Park_3.addFeatures(features_Juliana_Park_3);var lyr_Juliana_Park_3 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Juliana_Park_3, 
                style: style_Juliana_Park_3,
                title: '<img src="styles/legend/Juliana_Park_3.png" /> Juliana_Park'
            });var format_Trees_4 = new ol.format.GeoJSON();
var features_Trees_4 = format_Trees_4.readFeatures(json_Trees_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trees_4 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Trees_4.addFeatures(features_Trees_4);var lyr_Trees_4 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Trees_4, 
                style: style_Trees_4,
                title: '<img src="styles/legend/Trees_4.png" /> Trees'
            });var format_Swimming_Pools_5 = new ol.format.GeoJSON();
var features_Swimming_Pools_5 = format_Swimming_Pools_5.readFeatures(json_Swimming_Pools_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Swimming_Pools_5 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Swimming_Pools_5.addFeatures(features_Swimming_Pools_5);var lyr_Swimming_Pools_5 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Swimming_Pools_5, 
                style: style_Swimming_Pools_5,
                title: '<img src="styles/legend/Swimming_Pools_5.png" /> Swimming_Pools'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Study_Area_1.setVisible(true);lyr_Buildings_2.setVisible(true);lyr_Juliana_Park_3.setVisible(true);lyr_Trees_4.setVisible(true);lyr_Swimming_Pools_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Study_Area_1,lyr_Buildings_2,lyr_Juliana_Park_3,lyr_Trees_4,lyr_Swimming_Pools_5];
lyr_Study_Area_1.set('fieldAliases', {'id': 'id', 'shape_area': 'shape_area', });
lyr_Buildings_2.set('fieldAliases', {'id': 'id', 'bldng_id': 'bldng_id', 'name': 'name', 'zoning': 'zoning', 'shape_leng': 'shape_leng', 'buff_dist': 'buff_dist', 'orig_fid': 'orig_fid', 'shape_le_1': 'shape_le_1', 'shape_le_2': 'shape_le_2', 'shape_area': 'shape_area', });
lyr_Juliana_Park_3.set('fieldAliases', {'id': 'id', });
lyr_Trees_4.set('fieldAliases', {'id': 'id', });
lyr_Swimming_Pools_5.set('fieldAliases', {'id': 'id', 'pool': 'pool', });
lyr_Study_Area_1.set('fieldImages', {'id': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_Buildings_2.set('fieldImages', {'id': 'TextEdit', 'bldng_id': 'TextEdit', 'name': 'TextEdit', 'zoning': 'TextEdit', 'shape_leng': 'TextEdit', 'buff_dist': 'TextEdit', 'orig_fid': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_le_2': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_Juliana_Park_3.set('fieldImages', {'id': 'Range', });
lyr_Trees_4.set('fieldImages', {'id': 'Range', });
lyr_Swimming_Pools_5.set('fieldImages', {'id': 'TextEdit', 'pool': 'TextEdit', });
lyr_Study_Area_1.set('fieldLabels', {'id': 'no label', 'shape_area': 'inline label', });
lyr_Buildings_2.set('fieldLabels', {'id': 'no label', 'bldng_id': 'inline label', 'name': 'no label', 'zoning': 'inline label', 'shape_leng': 'no label', 'buff_dist': 'no label', 'orig_fid': 'no label', 'shape_le_1': 'no label', 'shape_le_2': 'no label', 'shape_area': 'inline label', });
lyr_Juliana_Park_3.set('fieldLabels', {'id': 'no label', });
lyr_Trees_4.set('fieldLabels', {'id': 'no label', });
lyr_Swimming_Pools_5.set('fieldLabels', {'id': 'no label', 'pool': 'inline label', });
lyr_Swimming_Pools_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});