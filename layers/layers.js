var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_petfinder_shelters_1 = new ol.format.GeoJSON();
var features_petfinder_shelters_1 = format_petfinder_shelters_1.readFeatures(json_petfinder_shelters_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_petfinder_shelters_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_petfinder_shelters_1.addFeatures(features_petfinder_shelters_1);
var lyr_petfinder_shelters_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_petfinder_shelters_1, 
                style: style_petfinder_shelters_1,
                popuplayertitle: 'petfinder_shelters',
                interactive: true,
                title: '<img src="styles/legend/petfinder_shelters_1.png" /> petfinder_shelters'
            });
var format_dog_2 = new ol.format.GeoJSON();
var features_dog_2 = format_dog_2.readFeatures(json_dog_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dog_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dog_2.addFeatures(features_dog_2);
var lyr_dog_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dog_2, 
                style: style_dog_2,
                popuplayertitle: 'dog',
                interactive: true,
                title: '<img src="styles/legend/dog_2.png" /> dog'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_petfinder_shelters_1.setVisible(true);lyr_dog_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_petfinder_shelters_1,lyr_dog_2];
lyr_petfinder_shelters_1.set('fieldAliases', {'address1': 'address1', 'address2': 'address2', 'city': 'city', 'country': 'country', 'email': 'email', 'id': 'id', 'latitude': 'latitude', 'longitude': 'longitude', 'name': 'name', 'phone': 'phone', 'state': 'state', 'zip': 'zip', });
lyr_dog_2.set('fieldAliases', {'address1': 'address1', 'address2': 'address2', 'city': 'city', 'country': 'country', 'email': 'email', 'id': 'id', 'latitude': 'latitude', 'longitude': 'longitude', 'name': 'name', 'phone': 'phone', 'state': 'state', 'zip': 'zip', });
lyr_petfinder_shelters_1.set('fieldImages', {'address1': '', 'address2': '', 'city': '', 'country': '', 'email': '', 'id': '', 'latitude': '', 'longitude': '', 'name': '', 'phone': '', 'state': '', 'zip': '', });
lyr_dog_2.set('fieldImages', {'address1': '', 'address2': '', 'city': '', 'country': '', 'email': '', 'id': '', 'latitude': '', 'longitude': '', 'name': '', 'phone': '', 'state': '', 'zip': '', });
lyr_petfinder_shelters_1.set('fieldLabels', {'address1': 'no label', 'address2': 'no label', 'city': 'no label', 'country': 'no label', 'email': 'no label', 'id': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'name': 'no label', 'phone': 'no label', 'state': 'no label', 'zip': 'no label', });
lyr_dog_2.set('fieldLabels', {'address1': 'no label', 'address2': 'no label', 'city': 'no label', 'country': 'no label', 'email': 'no label', 'id': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'name': 'no label', 'phone': 'no label', 'state': 'no label', 'zip': 'no label', });
lyr_dog_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});