import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let response = 'Response metrics show how long this answer took and how many tokens it used.';
            assistInstance.current.addPromptResponse(response, true, {
                usage: { inputTokens: 120, cachedInputTokens: 0, outputTokens: 48, reasoningTokens: 0 },
                timing: { durationMs: 1250, ttftMs: 320, streamMs: 930 }
            });
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="telemetry-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptPlaceholder="Type a message..." showResponseMetrics={true} promptRequest={onPromptRequest}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
