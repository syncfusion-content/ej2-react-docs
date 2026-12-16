import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { WebMcp, DialogWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Dialog tools once, outside components.
WebMcp.Inject(DialogWebMcp);

function App() {
    const control = useRef<DialogComponent>(null);

    // Registers the Dialog while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'dialog',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['dialog.content.read', 'dialog.state.read', 'dialog.visibility.update'],
            Editor: ['dialog.buttons.invoke', 'dialog.content.read', 'dialog.state.read', 'dialog.visibility.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <DialogComponent ref={control}
            header="Delete file"
            content="Delete Report.docx? This cannot be undone."
            showCloseIcon={true}
            width="320px"
            target={document.body}
            buttons={[
                    { buttonModel: { content: 'Delete', isPrimary: true } },
                    { buttonModel: { content: 'Cancel' } }
                ]} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
