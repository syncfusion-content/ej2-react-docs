import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { AutoCompleteComponent } from '@syncfusion/ej2-react-dropdowns';
import { WebMcp, AutoCompleteWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the AutoComplete tools once, outside components.
WebMcp.Inject(AutoCompleteWebMcp);

function App() {
    const control = useRef<AutoCompleteComponent>(null);

    // Registers the AutoComplete while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'fruit',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['autocomplete.items.read', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.value.read', 'autocomplete.view.update'],
            Editor: ['autocomplete.items.create', 'autocomplete.items.read', 'autocomplete.items.update', 'autocomplete.settings.read', 'autocomplete.settings.update', 'autocomplete.state.read', 'autocomplete.state.update', 'autocomplete.value.delete', 'autocomplete.value.read', 'autocomplete.value.update', 'autocomplete.view.update']
        },
        fields: { id: 'public', name: 'public' },
        allowRawDataRead: true,
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <AutoCompleteComponent ref={control}
            dataSource={[
                    { id: 'a', name: 'Apple' },
                    { id: 'b', name: 'Banana' },
                    { id: 'c', name: 'Cherry' }
                ]}
            fields={ { value: 'id', text: 'name' } }
            value="a"
            placeholder="Choose a fruit"
            width="250px" />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
