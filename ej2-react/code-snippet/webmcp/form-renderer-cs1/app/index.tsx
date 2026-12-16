import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { FormRendererComponent } from '@syncfusion/ej2-react-form-renderer';
import { WebMcp, FormRendererWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the FormRenderer tools once, outside components.
WebMcp.Inject(FormRendererWebMcp);

function App() {
    const control = useRef<FormRendererComponent>(null);

    // Registers the FormRenderer while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'form-renderer',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['formRenderer.data.read', 'formRenderer.fields.read', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run'],
            Editor: ['formRenderer.data.read', 'formRenderer.data.reset', 'formRenderer.data.update', 'formRenderer.fields.read', 'formRenderer.form.submit', 'formRenderer.pages.read', 'formRenderer.pages.update', 'formRenderer.schema.read', 'formRenderer.validation.read', 'formRenderer.validation.run']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <FormRendererComponent ref={control}
            schema={ {
                    version: '0.1.0',
                    properties: {
                        firstName: { id: 'tb_first', name: 'firstName', type: 'string', label: 'First name', widget: 'textbox', required: true },
                        email: { id: 'tb_email', name: 'email', type: 'string', label: 'Email', widget: 'textbox' },
                        country: { id: 'dd_country', name: 'country', type: 'string', label: 'Country', widget: 'dropdown', options: ['India', 'United States'] }
                    },
                    layout: [{ type: 'field', propertyId: 'firstName' }, { type: 'field', propertyId: 'email' }, { type: 'field', propertyId: 'country' }]
                } }
            submit={(data: object) => console.log(data)} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
