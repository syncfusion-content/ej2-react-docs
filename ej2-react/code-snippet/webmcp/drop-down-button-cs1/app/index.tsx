import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { DropDownButtonComponent } from '@syncfusion/ej2-react-splitbuttons';
import { WebMcp, DropDownButtonWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the DropDownButton tools once, outside components.
WebMcp.Inject(DropDownButtonWebMcp);

function App() {
    const control = useRef<DropDownButtonComponent>(null);

    // Registers the DropDownButton while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'actions',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read'],
            Editor: ['dropdownbutton.focus.update', 'dropdownbutton.items.read', 'dropdownbutton.popup.close', 'dropdownbutton.popup.open', 'dropdownbutton.state.read']
        }
    });

    return (
        <DropDownButtonComponent ref={control}
            items={[
                    { id: 'edit', text: 'Edit' },
                    { separator: true },
                    { id: 'delete', text: 'Delete' }
                ]}
            content="Actions" />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
