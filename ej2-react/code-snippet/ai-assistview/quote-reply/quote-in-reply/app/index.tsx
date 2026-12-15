import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'Quote reply lets you select part of an answer and quote it in your next prompt. Select the text, then choose Quote in reply or press Alt+Q.';
            assistInstance.current.addPromptResponse(defaultResponse, true);
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="quote-reply-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptRequest={onPromptRequest} promptSuggestions={['How do I quote part of an answer?']}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
