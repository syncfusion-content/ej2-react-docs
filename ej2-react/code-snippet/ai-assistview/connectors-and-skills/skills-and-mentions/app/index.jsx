import { AIAssistViewComponent } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef(null);

    const skills = [
        { id: 'explain', name: 'Explain simply', description: 'Explains a topic for a newcomer.', instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.' },
        { id: 'code-review', name: 'Code reviewer', description: 'Reviews code for bugs, security and readability.', instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.' }
    ];

    const onPromptRequest = (args) => {
        setTimeout(() => {
            let mentions = args.mentions && args.mentions.length ? args.mentions.join(', ') : 'none';
            assistInstance.current.addPromptResponse('Mentions in this prompt: ' + mentions + '.');
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="mention-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptPlaceholder="Type @ for connectors or / for skills" skills={skills} promptRequest={onPromptRequest}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
