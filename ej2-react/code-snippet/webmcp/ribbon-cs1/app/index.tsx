import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { RibbonComponent } from '@syncfusion/ej2-react-ribbon';
import { WebMcp, RibbonWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Ribbon tools once, outside components.
WebMcp.Inject(RibbonWebMcp);

function App() {
    const control = useRef<RibbonComponent>(null);

    // Registers the Ribbon while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'ribbon',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['ribbon.groups.read', 'ribbon.groups.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update'],
            Editor: ['ribbon.groups.create', 'ribbon.groups.delete', 'ribbon.groups.read', 'ribbon.groups.update', 'ribbon.items.create', 'ribbon.items.delete', 'ribbon.items.update', 'ribbon.tabs.read', 'ribbon.tabs.update', 'ribbon.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <RibbonComponent ref={control}
            tabs={[{
                    header: 'Home',
                    groups: [{
                        header: 'Clipboard',
                        collections: [{ items: [
                            { id: 'cut', type: 'Button', buttonSettings: { content: 'Cut', iconCss: 'e-icons e-cut' } },
                            { id: 'copy', type: 'Button', buttonSettings: { content: 'Copy', iconCss: 'e-icons e-copy' } }
                        ] }]
                    }]
                }]} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
