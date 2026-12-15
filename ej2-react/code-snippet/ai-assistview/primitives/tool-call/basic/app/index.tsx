import { ToolCallPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const callRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const input = { database: 'analytics', query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3' };
        const rows = [
            { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
            { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
            { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
        ];
        const timers: number[] = [];
        const later = (ms: number, action: () => void) => { timers.push(window.setTimeout(action, ms)); };

        const call = new ToolCallPrimitive({
            toolName: 'database_query',
            serverName: 'mcp-postgres',
            status: 'Pending',
            allowCancel: true,
            approvalResponse: (args) => {
                if (!args.approved) {
                    call.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
                    return;
                }
                call.setProperties({ approval: { approved: true }, status: 'Responded' });
                later(500, () => call.setProperties({ status: 'Running', startedAt: Date.now(), progressText: 'Querying users' }));
                later(2300, () => call.setProperties({
                    status: 'Completed', output: rows, resultSummary: '3 rows', durationMs: 1800, progressText: ''
                }));
            },
            cancel: () => call.setProperties({ status: 'Cancelled' })
        }, callRef.current);

        // The input streams in, then the backend asks for approval.
        later(600, () => call.setProperties({ input }));
        later(1400, () => call.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: 'This tool will execute a query on the production database.' } }));

        return () => {
            timers.forEach((id) => window.clearTimeout(id));
            call.destroy();
        };
    }, []);

    return (
        // specifies the tag for render the Tool Call primitive
        <div className="primitive-tool-call">
            <div ref={callRef}></div>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
