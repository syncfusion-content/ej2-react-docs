import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { GridComponent, Inject, Sort, Filter, Page, Edit } from '@syncfusion/ej2-react-grids';
import { WebMcp, GridWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

const orders: object[] = [
    { OrderID: 10248, CustomerName: 'Paul Henriot', ShipCity: 'Reims', Freight: 32.38, Email: 'paul@example.com' },
    { OrderID: 10249, CustomerName: 'Karin Josephs', ShipCity: 'London', Freight: 11.61, Email: 'karin@example.com' },
    { OrderID: 10250, CustomerName: 'Mario Pontes', ShipCity: 'Rio de Janeiro', Freight: 65.83, Email: 'mario@example.com' },
    { OrderID: 10251, CustomerName: 'Mary Saveley', ShipCity: 'London', Freight: 41.34, Email: 'mary@example.com' }
];

// Load the Grid tools once, outside components.
WebMcp.Inject(GridWebMcp);

function App() {
    const grid = useRef<GridComponent>(null);

    // Registers the Grid while App is mounted, and removes it on unmount.
    useWebMcp(grid, {
        name: 'orders',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Editor: ['grid.data.read', 'grid.view.update', 'grid.rows.update']
        },
        fields: { OrderID: 'public', CustomerName: 'public', ShipCity: 'public', Freight: 'public' },
        onApprove: async (request) => confirm(`Allow ${request.tool} on ${request.affectedCount} item(s)?`)
    });

    return (
        <GridComponent ref={grid}
            dataSource={orders}
            allowSorting={true}
            allowFiltering={true}
            allowPaging={true}
            editSettings={ { allowEditing: true } }
            columns={[
                    { field: 'OrderID', headerText: 'Order ID', isPrimaryKey: true, width: 100 },
                    { field: 'CustomerName', headerText: 'Customer', width: 150 },
                    { field: 'ShipCity', headerText: 'Ship City', width: 130 },
                    { field: 'Freight', headerText: 'Freight', format: 'C2', width: 100 }
                ]}>
            <Inject services={[Sort, Filter, Page, Edit]} />
        </GridComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
