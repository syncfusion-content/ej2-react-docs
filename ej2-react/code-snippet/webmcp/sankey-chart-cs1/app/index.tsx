import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { SankeyComponent } from '@syncfusion/ej2-react-charts';
import { WebMcp, SankeyWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Sankey tools once, outside components.
WebMcp.Inject(SankeyWebMcp);

function App() {
    const control = useRef<SankeyComponent>(null);

    // Registers the Sankey while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'sankey-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['sankey.info.read', 'sankey.links.read', 'sankey.nodes.read'],
            Editor: ['sankey.data.replace', 'sankey.info.read', 'sankey.links.create', 'sankey.links.delete', 'sankey.links.read', 'sankey.links.update', 'sankey.nodes.create', 'sankey.nodes.delete', 'sankey.nodes.read']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <SankeyComponent ref={control}
            height="350px"
            nodes={[{ id: 'Solar', label: { text: 'Solar' } }, { id: 'Wind', label: { text: 'Wind' } }, { id: 'Grid', label: { text: 'Grid' } }]}
            links={[{ sourceId: 'Solar', targetId: 'Grid', value: 40 }, { sourceId: 'Wind', targetId: 'Grid', value: 25 }]} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
