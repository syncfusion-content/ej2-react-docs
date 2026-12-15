import { AIAssistViewComponent, PromptRequestEventArgs, AssistEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const assistInstance = React.useRef<AIAssistViewComponent>(null);
    const [lastRating, setLastRating] = React.useState<string>('No rating yet.');

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'Rate this response with the like or dislike actions. A negative rating can include reasons and a comment.';
            assistInstance.current.addPromptResponse(defaultResponse);
        }, 1000);
    };

    const onResponseFeedback = (args: AssistEventArgs) => {
        const feedback: any = args.payload;
        if (feedback.value === 'positive') {
            setLastRating('Rated helpful.');
        } else if (feedback.value === 'negative') {
            setLastRating('Rated unhelpful. Reasons: ' + feedback.reasonLabels.join(', ') + '. Comment: ' + feedback.comment);
        } else {
            setLastRating('Rating cleared.');
        }
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div>
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} enableFeedback={true} promptRequest={onPromptRequest} responseFeedback={onResponseFeedback} promptPlaceholder={'Type a message...'}></AIAssistViewComponent>
            <p className="feedback-status">{lastRating}</p>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
