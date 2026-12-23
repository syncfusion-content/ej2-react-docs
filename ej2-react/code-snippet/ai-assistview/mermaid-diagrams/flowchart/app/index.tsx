import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```';
            assistInstance.current.addPromptResponse(defaultResponse, true);
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="diagrams-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} libraryLoaders={{ mermaid: () => System.import('mermaid') }} promptRequest={onPromptRequest} promptSuggestions={['Draw a CI/CD pipeline as a flowchart']}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
