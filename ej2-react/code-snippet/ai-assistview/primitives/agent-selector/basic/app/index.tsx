import { AgentSelectorPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

function App() {
    const hostRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        // The application owns the selection: the primitive raises change and the app stores the value.
        const selector: any = new AgentSelectorPrimitive({
            agents: [
                { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
                { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus', capabilities: ['Web search', 'Files', 'Charts'] },
                { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy', availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
            ],
            value: 'general',
            change: (args: any): void => {
                selector.value = args.agent;
            }
        }, hostRef.current);

        return (): void => {
            selector.destroy();
        };
    }, []);

    return (
        // specifies the host element for the Agent Selector primitive
        <div className="primitive-agent-selector">
            <section className="demo-section">
                <div ref={hostRef}></div>
            </section>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
