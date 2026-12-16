import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { PivotViewComponent } from '@syncfusion/ej2-react-pivotview';
import { WebMcp, PivotViewWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the PivotView tools once, outside components.
WebMcp.Inject(PivotViewWebMcp);

function App() {
    const control = useRef<PivotViewComponent>(null);

    // Registers the PivotView while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'pivot-table',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['pivot.calculatedFields.update', 'pivot.formatting.update', 'pivot.report.update', 'pivot.view.update'],
            Editor: ['pivot.calculatedFields.update', 'pivot.data.export', 'pivot.data.update', 'pivot.formatting.update', 'pivot.report.update', 'pivot.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <PivotViewComponent ref={control}
            dataSourceSettings={ {
                    dataSource: [
                        { Country: 'France', Year: 'FY 2025', Amount: 1200 },
                        { Country: 'France', Year: 'FY 2026', Amount: 1500 },
                        { Country: 'Germany', Year: 'FY 2025', Amount: 900 },
                        { Country: 'Germany', Year: 'FY 2026', Amount: 1100 }
                    ],
                    rows: [{ name: 'Country' }],
                    columns: [{ name: 'Year' }],
                    values: [{ name: 'Amount' }]
                } }
            height={300} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
