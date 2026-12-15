import { PromptInputPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const promptRef = React.useRef<HTMLDivElement>(null);
    const [messages, setMessages] = React.useState<string[]>([]);
    const [status, setStatus] = React.useState<string>('Ready');

    React.useEffect(() => {
        const prompt = new PromptInputPrimitive({
            placeholder: 'Ask about this quarter\'s numbers',
            allowAttachments: true,
            maxAttachments: 5,
            showCounter: true,
            maxLength: 400,
            toolbarItems: [
                { id: 'web', text: 'Search', iconCss: 'e-icons e-search', tooltip: 'Search the web', toggle: true }
            ],
            beforeSend: (args) => {
                const text = args.payload.text;
                setMessages((items) => items.concat(text));
                setStatus('Submitted');
                setTimeout(() => setStatus('Ready'), 1000);
            },
            beforeStop: () => setStatus('Ready')
        });
        prompt.appendTo(promptRef.current);
        return () => prompt.destroy();
    }, []);

    return (
        // specifies the tag for render the Prompt Input primitive
        <div className="primitive-prompt-input">
            <div className="demo-chat">
                <div className="demo-thread" aria-live="polite">
                    {messages.map((text, index) => <div className="demo-msg" data-role="user" key={index}>{text}</div>)}
                </div>
                <div ref={promptRef}></div>
            </div>
            <p>Status: {status}</p>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
