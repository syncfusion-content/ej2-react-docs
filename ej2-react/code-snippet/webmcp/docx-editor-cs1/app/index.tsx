import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { DocumentEditorComponent, Inject, Editor, Selection, Search, EditorHistory, SfdtExport } from '@syncfusion/ej2-react-documenteditor';
import { WebMcp, DocumentEditorWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the DocumentEditor tools once, outside components.
WebMcp.Inject(DocumentEditorWebMcp);

function App() {
    const control = useRef<DocumentEditorComponent>(null);

    // Registers the DocumentEditor while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'docx-editor',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.document.read', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update'],
            Editor: ['documenteditor.bookmarks.create', 'documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.content.update', 'documenteditor.document.export', 'documenteditor.document.print', 'documenteditor.document.read', 'documenteditor.format.update', 'documenteditor.protection.delete', 'documenteditor.protection.update', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <DocumentEditorComponent ref={control}
            height="400px"
            isReadOnly={false}
            enableEditor={true}
            enableSelection={true}
            enableSearch={true}
            enableEditorHistory={true}
            enableSfdtExport={true}>
            <Inject services={[Editor, Selection, Search, EditorHistory, SfdtExport]} />
        </DocumentEditorComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
