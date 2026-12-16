import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { DiagramComponent } from '@syncfusion/ej2-react-diagrams';
import { WebMcp, DiagramWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Diagram tools once, outside components.
WebMcp.Inject(DiagramWebMcp);

function App() {
    const control = useRef<DiagramComponent>(null);

    // Registers the Diagram while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'diagram',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['diagram.content.read', 'diagram.selection.update', 'diagram.view.update'],
            Editor: ['diagram.annotations.update', 'diagram.clipboard.update', 'diagram.connectors.create', 'diagram.content.export', 'diagram.content.load', 'diagram.content.read', 'diagram.history.delete', 'diagram.history.update', 'diagram.layers.update', 'diagram.layout.update', 'diagram.nodes.create', 'diagram.objects.delete', 'diagram.objects.update', 'diagram.ports.update', 'diagram.selection.update', 'diagram.settings.update', 'diagram.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <DiagramComponent ref={control}
            width="100%"
            height="400px"
            nodes={[
                    { id: 'start', offsetX: 150, offsetY: 80, width: 120, height: 50, annotations: [{ content: 'Start' }] },
                    { id: 'review', offsetX: 150, offsetY: 200, width: 120, height: 50, annotations: [{ content: 'Review' }] }
                ]}
            connectors={[{ id: 'link1', sourceID: 'start', targetID: 'review' }]} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
