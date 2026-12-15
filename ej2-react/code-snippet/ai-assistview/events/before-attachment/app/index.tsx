import { AIAssistViewComponent, PromptRequestEventArgs, BeforeAttachmentUploadEventArgs } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const attachmentSettings = {
        saveUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Save',
        removeUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Remove'
    };

    const assistInstance = React.useRef<AIAssistViewComponent>(null);

    const beforeAttachmentUpload = (args: BeforeAttachmentUploadEventArgs) => {
        // Your required action here
    };
    
    const onPromptRequest = (args: PromptRequestEventArgs) => {
        setTimeout(() => {
            let defaultResponse = 'For real-time prompt processing, connect the AIAssistView component to your preferred AI service, such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials to authenticate and enable seamless integration.';
            assistInstance.current.addPromptResponse(defaultResponse);
          }, 1000);
    };
  
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptRequest={onPromptRequest} enableAttachments={true} attachmentSettings= {attachmentSettings} beforeAttachmentUpload={beforeAttachmentUpload}></AIAssistViewComponent>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));