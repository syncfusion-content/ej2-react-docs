import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'Start a conversation, then open the history panel to return to an earlier one. Conversations are kept for this session.';
            assistInstance.current.addPromptResponse(defaultResponse);
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" ref={assistInstance} showConversationHistory={true} conversationStorage="Memory" promptRequest={onPromptRequest} promptPlaceholder={'Type a message...'}></AIAssistViewComponent>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
