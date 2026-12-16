import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { PdfViewerComponent, Inject, Toolbar, Magnification, Navigation, TextSearch, TextSelection, Annotation, FormFields, FormDesigner, BookmarkView, ThumbnailView, Print } from '@syncfusion/ej2-react-pdfviewer';
import { WebMcp, PdfViewerWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the PdfViewer tools once, outside components.
WebMcp.Inject(PdfViewerWebMcp);

function App() {
    const control = useRef<PdfViewerComponent>(null);

    // Registers the PdfViewer while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'pdf-viewer',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['pdfviewer.annotations.read', 'pdfviewer.document.read', 'pdfviewer.forms.read', 'pdfviewer.text.read', 'pdfviewer.view.update'],
            Editor: ['pdfviewer.annotations.delete', 'pdfviewer.annotations.read', 'pdfviewer.annotations.write', 'pdfviewer.document.export', 'pdfviewer.document.read', 'pdfviewer.forms.delete', 'pdfviewer.forms.read', 'pdfviewer.forms.write', 'pdfviewer.history.update', 'pdfviewer.pages.extract', 'pdfviewer.redaction.apply', 'pdfviewer.redaction.write', 'pdfviewer.text.read', 'pdfviewer.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <PdfViewerComponent ref={control}
            documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
            resourceUrl="https://cdn.syncfusion.com/ej2/35.1.37/dist/ej2-pdfviewer-lib"
            height="500px">
            <Inject services={[Toolbar, Magnification, Navigation, TextSearch, TextSelection, Annotation, FormFields, FormDesigner, BookmarkView, ThumbnailView, Print]} />
        </PdfViewerComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
