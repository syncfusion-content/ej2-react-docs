import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { FormBuilderComponent } from '@syncfusion/ej2-react-form-builder';
import { WebMcp, FormBuilderWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the FormBuilder tools once, outside components.
WebMcp.Inject(FormBuilderWebMcp);

function App() {
    const control = useRef<FormBuilderComponent>(null);

    // Registers the FormBuilder while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'form-builder',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.view.update'],
            Editor: ['formBuilder.fields.create', 'formBuilder.fields.delete', 'formBuilder.fields.update', 'formBuilder.preview.read', 'formBuilder.preview.update', 'formBuilder.schema.read', 'formBuilder.schema.update', 'formBuilder.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <FormBuilderComponent ref={control}
            schema={ {
                    version: '0.1.0',
                    properties: {
                        email: { id: 'textbox_1', name: 'email', type: 'string', label: 'Email Address', widget: 'textbox' },
                        phone: { id: 'textbox_2', name: 'phone', type: 'string', label: 'Phone', widget: 'textbox' }
                    },
                    layout: [{ type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'phone' }],
                    settings: { name: 'Contact' }
                } } />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
