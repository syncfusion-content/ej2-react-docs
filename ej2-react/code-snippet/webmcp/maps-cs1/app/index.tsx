import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { MapsComponent, Inject, Zoom, Selection, Marker } from '@syncfusion/ej2-react-maps';
import { WebMcp, MapsWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Maps tools once, outside components.
WebMcp.Inject(MapsWebMcp);

function App() {
    const control = useRef<MapsComponent>(null);

    // Registers the Maps while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'maps',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['maps.data.read', 'maps.layers.read', 'maps.layers.update', 'maps.selection.update', 'maps.view.update'],
            Editor: ['maps.data.read', 'maps.data.update', 'maps.layers.create', 'maps.layers.delete', 'maps.layers.read', 'maps.layers.update', 'maps.map.export', 'maps.markers.create', 'maps.markers.delete', 'maps.markers.update', 'maps.selection.update', 'maps.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <MapsComponent ref={control}
            zoomSettings={ { enable: true } }
            layers={[{
                    shapeData: {
                        type: 'FeatureCollection',
                        features: [
                            { type: 'Feature', properties: { name: 'North' }, geometry: { type: 'Polygon', coordinates: [[[0, 20], [40, 20], [40, 50], [0, 50], [0, 20]]] } },
                            { type: 'Feature', properties: { name: 'South' }, geometry: { type: 'Polygon', coordinates: [[[0, -10], [40, -10], [40, 18], [0, 18], [0, -10]]] } }
                        ]
                    },
                    shapePropertyPath: 'name',
                    shapeDataPath: 'region',
                    dataSource: [{ region: 'North', sales: 120 }, { region: 'South', sales: 80 }],
                    shapeSettings: { colorValuePath: 'sales', colorMapping: [{ from: 0, to: 100, color: '#90caf9' }, { from: 101, to: 200, color: '#1e88e5' }] },
                    markerSettings: [{ visible: true, dataSource: [{ latitude: 35, longitude: 20, name: 'Office' }] }]
                }]}>
            <Inject services={[Zoom, Selection, Marker]} />
        </MapsComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
