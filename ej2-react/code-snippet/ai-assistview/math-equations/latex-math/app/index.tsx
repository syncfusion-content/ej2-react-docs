import { AIAssistViewComponent, PromptRequestEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$\nx = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n$$';
            assistInstance.current.addPromptResponse(defaultResponse, true);
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="math-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} libraryLoaders={{ katex: () => System.import('katex') }} promptRequest={onPromptRequest} promptSuggestions={['Derive the quadratic formula']}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
