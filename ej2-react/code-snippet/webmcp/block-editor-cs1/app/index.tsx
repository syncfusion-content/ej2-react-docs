import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { BlockEditorComponent } from '@syncfusion/ej2-react-blockeditor';
import { WebMcp, BlockEditorWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the BlockEditor tools once, outside components.
WebMcp.Inject(BlockEditorWebMcp);

function App() {
    const control = useRef<BlockEditorComponent>(null);

    // Registers the BlockEditor while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'block-editor',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['blockeditor.blocks.read', 'blockeditor.document.read', 'blockeditor.selection.update', 'blockeditor.settings.update'],
            Editor: ['blockeditor.blocks.create', 'blockeditor.blocks.delete', 'blockeditor.blocks.move', 'blockeditor.blocks.read', 'blockeditor.blocks.update', 'blockeditor.document.export', 'blockeditor.document.read', 'blockeditor.document.replace', 'blockeditor.selection.update', 'blockeditor.settings.update', 'blockeditor.text.format']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <BlockEditorComponent ref={control}
            blocks={[
                    { id: 'h1', blockType: 'Heading', properties: { level: 2 }, content: [{ contentType: 'Text', content: 'Project plan' }] },
                    { id: 'p1', blockType: 'Paragraph', content: [{ contentType: 'Text', content: 'Ship the first release in April.' }] },
                    { id: 'c1', blockType: 'Checklist', properties: { isChecked: true }, content: [{ contentType: 'Text', content: 'Write the specs' }] }
                ]} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
