import { ModelSelectorPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const selectorRef = React.useRef<HTMLDivElement>(null);
    const promptRef = React.useRef<HTMLTextAreaElement>(null);

    React.useEffect(() => {
        const selector = new ModelSelectorPrimitive({
            models: [
                { id: 'claude-opus', name: 'Claude Opus', provider: 'anthropic', info: 'Most capable for complex work',
                    thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
                { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'anthropic', info: 'Balanced quality and speed',
                    thinkingLevels: ['Low', 'High'] },
                { id: 'claude-haiku', name: 'Claude Haiku', provider: 'anthropic', info: 'Fastest for everyday tasks' }
            ],
            providers: [{ id: 'anthropic', name: 'Anthropic' }],
            value: 'claude-sonnet',
            thinking: 'High'
        });
        selector.appendTo(selectorRef.current);
        return () => selector.destroy();
    }, []);

    const onSend = () => {
        promptRef.current.value = '';
    };

    return (
        // specifies the tag for render the Model Selector primitive in a chat composer
        <div className="primitive-model-selector">
            <section className="demo-section">
                <h4>Model selector in a composer</h4>
                <div className="demo-composer">
                    <textarea ref={promptRef} rows={3} placeholder="Ask anything" aria-label="Message" />
                    <div className="demo-composer-footer">
                        <div ref={selectorRef}></div>
                        <button type="button" className="e-btn" onClick={onSend}>Send</button>
                    </div>
                </div>
            </section>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
