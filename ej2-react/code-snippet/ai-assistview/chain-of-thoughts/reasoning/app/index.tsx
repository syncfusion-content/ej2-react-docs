import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let response = 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.';
            assistInstance.current.addPromptResponse(response, true, {
                reasoning: '- The bug fix is small and blocks users.\n- A refactor carries more risk before the fix is verified.',
                reasoningDurationMs: 3200
            } as any);
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="thinking-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptPlaceholder="Type a message..." showReasoning={true} showToolCalls={true} reasoningEffort="medium" promptRequest={onPromptRequest}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
