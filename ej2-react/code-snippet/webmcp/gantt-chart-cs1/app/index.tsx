import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { GanttComponent, Inject, Selection } from '@syncfusion/ej2-react-gantt';
import { WebMcp, GanttWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Gantt tools once, outside components.
WebMcp.Inject(GanttWebMcp);

function App() {
    const control = useRef<GanttComponent>(null);

    // Registers the Gantt while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'gantt-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['gantt.columns.read', 'gantt.history.read', 'gantt.tasks.read', 'gantt.view.update'],
            Editor: ['gantt.columns.read', 'gantt.dependencies.update', 'gantt.history.read', 'gantt.history.update', 'gantt.tasks.create', 'gantt.tasks.delete', 'gantt.tasks.export', 'gantt.tasks.read', 'gantt.tasks.update', 'gantt.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <GanttComponent ref={control}
            dataSource={[
                    { TaskID: 1, TaskName: 'Project', StartDate: new Date('2026-04-01'), subtasks: [
                        { TaskID: 2, TaskName: 'Design', StartDate: new Date('2026-04-01'), Duration: 3, Progress: 50 },
                        { TaskID: 3, TaskName: 'Build', StartDate: new Date('2026-04-06'), Duration: 4, Progress: 0, Predecessor: '2FS' }
                    ] }
                ]}
            taskFields={ {
                    id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration',
                    progress: 'Progress', dependency: 'Predecessor', child: 'subtasks'
                } }
            height="350px"
            projectStartDate={new Date('2026-03-30')}
            projectEndDate={new Date('2026-04-30')}>
            <Inject services={[Selection]} />
        </GanttComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
