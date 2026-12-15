import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'A promise is a value that may not be ready yet. It starts pending, then becomes fulfilled or rejected [1]. then runs on success and catch runs on failure [2].';
            assistInstance.current.addPromptResponse(defaultResponse, true, {
                sources: [
                    {
                        title: 'Using promises',
                        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises',
                        domain: 'developer.mozilla.org',
                        snippet: 'A promise is pending until it is fulfilled or rejected.'
                    },
                    {
                        title: 'Promise.prototype.then()',
                        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then',
                        domain: 'developer.mozilla.org',
                        snippet: 'then and catch handle fulfillment and rejection.'
                    }
                ]
            });
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="citations-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptRequest={onPromptRequest} showCitations={true} promptSuggestions={['How do promises work in JavaScript?']}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
