import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';
import { WebMcp, SpreadsheetWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Spreadsheet tools once, outside components.
WebMcp.Inject(SpreadsheetWebMcp);

function App() {
    const control = useRef<SpreadsheetComponent>(null);

    // Registers the Spreadsheet while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'spreadsheet',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['spreadsheet.cells.read', 'spreadsheet.formulas.read', 'spreadsheet.sheets.read', 'spreadsheet.view.update'],
            Editor: ['spreadsheet.cells.read', 'spreadsheet.cells.update', 'spreadsheet.charts.create', 'spreadsheet.clipboard.read', 'spreadsheet.clipboard.write', 'spreadsheet.export.run', 'spreadsheet.format.update', 'spreadsheet.formulas.read', 'spreadsheet.sheets.create', 'spreadsheet.sheets.read', 'spreadsheet.structure.delete', 'spreadsheet.structure.update', 'spreadsheet.validation.update', 'spreadsheet.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <SpreadsheetComponent ref={control}
            sheets={[{
                    name: 'Price Details',
                    rows: [
                        { cells: [{ value: 'Item' }, { value: 'Price' }] },
                        { cells: [{ value: 'Shoes' }, { value: '10' }] },
                        { cells: [{ value: 'Hat' }, { value: '5' }] }
                    ]
                }]}
            height="400px" />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
