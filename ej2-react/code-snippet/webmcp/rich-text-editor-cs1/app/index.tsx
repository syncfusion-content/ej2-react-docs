import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { RichTextEditorComponent, Inject, Toolbar, Link, Image, HtmlEditor, QuickToolbar } from '@syncfusion/ej2-react-richtexteditor';
import { WebMcp, RichTextEditorWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the RichTextEditor tools once, outside components.
WebMcp.Inject(RichTextEditorWebMcp);

function App() {
    const control = useRef<RichTextEditorComponent>(null);

    // Registers the RichTextEditor while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'rich-text-editor',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['richtexteditor.content.read', 'richtexteditor.selection.update', 'richtexteditor.view.update'],
            Editor: ['richtexteditor.content.export', 'richtexteditor.content.read', 'richtexteditor.content.update', 'richtexteditor.selection.update', 'richtexteditor.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <RichTextEditorComponent ref={control}
            value="<h2>Release notes</h2><p>The editor now supports <strong>WebMCP</strong>.</p>">
            <Inject services={[Toolbar, Link, Image, HtmlEditor, QuickToolbar]} />
        </RichTextEditorComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
