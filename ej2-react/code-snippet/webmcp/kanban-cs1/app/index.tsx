import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { KanbanComponent } from '@syncfusion/ej2-react-kanban';
import { WebMcp, KanbanWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Kanban tools once, outside components.
WebMcp.Inject(KanbanWebMcp);

function App() {
    const control = useRef<KanbanComponent>(null);

    // Registers the Kanban while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'kanban',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['kanban.cards.read', 'kanban.dialog.update', 'kanban.view.update'],
            Editor: ['kanban.cards.create', 'kanban.cards.delete', 'kanban.cards.read', 'kanban.cards.update', 'kanban.columns.create', 'kanban.columns.delete', 'kanban.dialog.update', 'kanban.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <KanbanComponent ref={control}
            dataSource={[
                    { Id: 'Task 1', Status: 'Open', Summary: 'Analyze the new requirements' },
                    { Id: 'Task 2', Status: 'InProgress', Summary: 'Fix the login issue' },
                    { Id: 'Task 3', Status: 'Close', Summary: 'Update the release notes' }
                ]}
            keyField="Status"
            columns={[
                    { headerText: 'To Do', keyField: 'Open' },
                    { headerText: 'In Progress', keyField: 'InProgress' },
                    { headerText: 'Done', keyField: 'Close' }
                ]}
            cardSettings={ { headerField: 'Id', contentField: 'Summary' } } />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
