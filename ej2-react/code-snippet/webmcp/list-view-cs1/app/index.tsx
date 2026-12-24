import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { ListViewComponent } from '@syncfusion/ej2-react-lists';
import { WebMcp, ListViewWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the ListView tools once, outside components.
WebMcp.Inject(ListViewWebMcp);

function App() {
    const control = useRef<ListViewComponent>(null);

    // Registers the ListView while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'tasks',
        context: () => ({ userId: 'u-101', roles: ['Editor'] }),
        rolePermissions: {
            Reader: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update'],
            Editor: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update']
        },
        fields: { id: 'public', text: 'public' },
        allowRawDataRead: true
    });

    return (
        <ListViewComponent ref={control}
            dataSource={[
                    { id: 'l1', text: 'Reply to the support ticket' },
                    { id: 'l2', text: 'Review the pull request' },
                    { id: 'l3', text: 'Book the meeting room' }
                ]}
            fields={ { id: 'id', text: 'text' } }
            showCheckBox={true} />
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
