import { AIAssistViewComponent } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef(null);

    const voiceSettings = { enable: true, language: 'en-US', speechRate: 1, silenceTimeout: 1200 };

    const onPromptRequest = (args) => {
        setTimeout(() => {
            let response = 'Voice mode listens, sends what you said when you pause, and then answers aloud.';
            assistInstance.current.addPromptResponse(response);
        }, 1000);
    };

    const onVoiceModeChange = (args) => {
        console.log(args.payload.active ? 'Voice mode started' : 'Voice mode ended');
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="voice-mode-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptPlaceholder="Type a message..." voiceSettings={voiceSettings} voiceModeChange={onVoiceModeChange} promptRequest={onPromptRequest}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
