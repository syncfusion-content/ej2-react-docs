import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const assistInstance = React.useRef<AIAssistViewComponent>(null);
    const agentModeSettings = {
        enable: true,
        selectedMode: 'Ask',
        customAgents: [
            { id: 'writer', name: 'Writer', description: 'Drafts and edits text.', instructions: 'Answer as a careful technical writer.' }
        ]
    };

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'Agent modes choose how the assistant handles a prompt. Ask answers questions, Plan researches an approach before changes, and Agent carries out tasks.';
            assistInstance.current.addPromptResponse(defaultResponse);
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" ref={assistInstance} agentModeSettings={agentModeSettings} promptRequest={onPromptRequest} promptPlaceholder={'Type a message...'}></AIAssistViewComponent>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
