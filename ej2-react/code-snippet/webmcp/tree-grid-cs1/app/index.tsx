import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { TreeGridComponent, Inject, Sort, Filter, Page } from '@syncfusion/ej2-react-treegrid';
import { WebMcp, TreeGridWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the TreeGrid tools once, outside components.
WebMcp.Inject(TreeGridWebMcp);

function App() {
    const control = useRef<TreeGridComponent>(null);

    // Registers the TreeGrid while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'tree-grid',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['treegrid.columns.read', 'treegrid.data.read', 'treegrid.rows.read', 'treegrid.selection.update', 'treegrid.view.update'],
            Editor: ['treegrid.columns.read', 'treegrid.data.read', 'treegrid.rows.create', 'treegrid.rows.delete', 'treegrid.rows.export', 'treegrid.rows.read', 'treegrid.rows.update', 'treegrid.selection.update', 'treegrid.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <TreeGridComponent ref={control}
            dataSource={[
                    { TaskID: 1, TaskName: 'Planning', Owner: 'Ann', Progress: 60, subtasks: [
                        { TaskID: 2, TaskName: 'Plan timeline', Owner: 'Bob', Progress: 100 },
                        { TaskID: 3, TaskName: 'Plan budget', Owner: 'Cy', Progress: 20 }
                    ] },
                    { TaskID: 4, TaskName: 'Design', Owner: 'Dee', Progress: 10, subtasks: [
                        { TaskID: 5, TaskName: 'Software specification', Owner: 'Ann', Progress: 0 }
                    ] }
                ]}
            childMapping="subtasks"
            treeColumnIndex={1}
            allowSorting={true}
            allowFiltering={true}
            columns={[
                    { field: 'TaskID', headerText: 'Task ID', isPrimaryKey: true, width: 90, textAlign: 'Right' },
                    { field: 'TaskName', headerText: 'Task Name', width: 180 },
                    { field: 'Owner', headerText: 'Owner', width: 100 },
                    { field: 'Progress', headerText: 'Progress', width: 100, textAlign: 'Right' }
                ]}>
            <Inject services={[Sort, Filter, Page]} />
        </TreeGridComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
