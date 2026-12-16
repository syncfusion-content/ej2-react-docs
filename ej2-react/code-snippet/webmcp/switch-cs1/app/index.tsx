import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { WebMcp, SwitchWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Switch tools once, outside components.
WebMcp.Inject(SwitchWebMcp);

function App() {
    const control = useRef<SwitchComponent>(null);

    // Registers the Switch while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'switch',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['switch.labels.update', 'switch.state.read'],
            Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <SwitchComponent ref={control}
            checked={true}
            onLabel="On"
            offLabel="Off" />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
