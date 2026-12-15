import { AgentActivityPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

const STEP_LABELS: string[] = ['Search', 'Check order history', 'Draft the reply'];

function App() {
    const hostRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        let timer: number = 0;
        let index: number = 0;

        // The application owns the status and the steps; the primitive raises the control events.
        const stepsFor = (active: number): any[] =>
            STEP_LABELS.map((label: string, i: number) => ({
                label: label,
                status: i < active ? 'Completed' : i === active ? 'Active' : 'Pending'
            }));

        const advance = (): void => {
            activity.setProperties({ steps: stepsFor(index) });
            timer = window.setTimeout((): void => {
                index++;
                if (index < STEP_LABELS.length) {
                    advance();
                } else {
                    activity.setProperties({ status: 'Completed', steps: stepsFor(index) });
                }
            }, 1500);
        };

        const start = (): void => {
            window.clearTimeout(timer);
            index = 0;
            activity.setProperties({ status: 'Queued', steps: stepsFor(0), startedAt: null });
            timer = window.setTimeout((): void => {
                activity.setProperties({ status: 'Running', startedAt: Date.now() });
                advance();
            }, 1500);
        };

        const activity: any = new AgentActivityPrimitive({
            agentName: 'Support agent',
            runId: 'run-1',
            queuePosition: 2,
            queueLength: 3,
            allowPause: true,
            allowStop: true,
            allowRetry: true,
            showSteps: true,
            steps: stepsFor(0),
            pause: (): void => {
                window.clearTimeout(timer);
                activity.setProperties({ status: 'Paused' });
            },
            resume: (): void => {
                activity.setProperties({ status: 'Running' });
                advance();
            },
            stop: (): void => {
                window.clearTimeout(timer);
                activity.setProperties({ status: 'Cancelled' });
            },
            retry: (): void => start()
        }, hostRef.current);

        start();

        return (): void => {
            window.clearTimeout(timer);
            activity.destroy();
        };
    }, []);

    return (
        // specifies the host element for the Agent Activity primitive
        <div className="primitive-agent-activity">
            <section className="demo-section">
                <div ref={hostRef}></div>
            </section>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
