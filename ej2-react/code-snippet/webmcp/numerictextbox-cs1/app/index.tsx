import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { WebMcp, NumericTextBoxWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the NumericTextBox tools once, outside components.
WebMcp.Inject(NumericTextBoxWebMcp);

function App() {
    const control = useRef<NumericTextBoxComponent>(null);

    // Registers the NumericTextBox while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'quantity',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['numerictextbox.value.read'],
            Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
        },
        fields: { value: 'public' },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <NumericTextBoxComponent ref={control}
            value={10}
            min={0}
            max={100}
            step={5}
            placeholder="Quantity"
            width="250px" />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
