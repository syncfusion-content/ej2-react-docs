import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { QueryBuilderComponent } from '@syncfusion/ej2-react-querybuilder';
import { WebMcp, QueryBuilderWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the QueryBuilder tools once, outside components.
WebMcp.Inject(QueryBuilderWebMcp);

function App() {
    const control = useRef<QueryBuilderComponent>(null);

    // Registers the QueryBuilder while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'query-builder',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.read', 'querybuilder.view.update'],
            Editor: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.delete', 'querybuilder.rules.lock', 'querybuilder.rules.read', 'querybuilder.rules.update', 'querybuilder.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <QueryBuilderComponent ref={control}
            columns={[
                    { field: 'EmployeeID', label: 'Employee ID', type: 'number' },
                    { field: 'City', label: 'City', type: 'string' }
                ]}
            rule={ { condition: 'and', rules: [{ field: 'City', label: 'City', operator: 'equal', type: 'string', value: 'Seattle' }] } } />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
