import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { ImageEditorComponent } from '@syncfusion/ej2-react-image-editor';
import { WebMcp, ImageEditorWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Image Editor tools once, outside components.
WebMcp.Inject(ImageEditorWebMcp);

function App() {
    const control = useRef<ImageEditorComponent>(null);

    // Registers the Image Editor while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'image',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['imageeditor.image.read', 'imageeditor.redactions.read', 'imageeditor.shapes.read', 'imageeditor.view.update'],
            Editor: ['imageeditor.history.update', 'imageeditor.image.export', 'imageeditor.image.open', 'imageeditor.image.read', 'imageeditor.image.reset', 'imageeditor.image.update', 'imageeditor.redactions.delete', 'imageeditor.redactions.read', 'imageeditor.redactions.update', 'imageeditor.shapes.delete', 'imageeditor.shapes.read', 'imageeditor.shapes.update', 'imageeditor.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <ImageEditorComponent ref={control}
            height="420px"
            created={() => control.current!.open('https://ej2.syncfusion.com/demos/src/image-editor/images/bridge.png')} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
