import { AgentTracePrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

function App() {
    const hostRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        // Times are milliseconds from the start of the run.
        const trace: any = new AgentTracePrimitive({
            traceId: 'support-1',
            title: 'Support agent run',
            spans: [
                { id: 'run', name: 'Support agent', kind: 'Agent', agentName: 'Support', startTime: 0, endTime: 9200, status: 'Completed' },
                { id: 'plan', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', provider: 'openai', startTime: 40, endTime: 1100,
                    inputTokens: 812, outputTokens: 164, cost: 0.0042, output: { content: 'I will look the order up.' } },
                { id: 'lookup', parentId: 'run', name: 'lookup_order', kind: 'Tool', startTime: 1950, endTime: 3100,
                    input: { orderId: 1042 }, output: { status: 'delayed', carrier: 'DHL' } },
                { id: 'approve', parentId: 'run', name: 'Approve refund', kind: 'Approval', startTime: 3200, endTime: 6200, approval: 'Approved',
                    approvedBy: 'Dana Ortiz' },
                { id: 'handoff', parentId: 'run', name: 'Hand off to billing', kind: 'Handoff', agentName: 'Support', targetAgentName: 'Billing',
                    startTime: 6250, endTime: 6350 }
            ]
        }, hostRef.current);

        return (): void => {
            trace.destroy();
        };
    }, []);

    return (
        // specifies the host element for the Agent Trace primitive
        <div className="primitive-agent-trace">
            <section className="demo-section">
                <div ref={hostRef}></div>
            </section>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
