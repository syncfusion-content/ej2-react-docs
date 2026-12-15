import { AIAssistViewComponent } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const assistInstance = React.useRef(null);

    const connectors = [
        {
            id: 'clock',
            name: 'World clock',
            description: 'Local time in any IANA time zone',
            status: 'connected',
            enabled: true,
            tools: [
                { id: 'get_local_time', description: 'Current date and time in an IANA time zone.', permission: 'allow' }
            ]
        }
    ];

    const mcpServers = [
        {
            id: 'deepwiki',
            name: 'DeepWiki',
            url: 'https://mcp.deepwiki.com/mcp',
            description: 'Documentation of public GitHub repositories'
        }
    ];

    const onCustomConnectorAdd = (args) => {
        args.status = 'connected';
    };

    const onPromptRequest = (args) => {
        setTimeout(() => {
            assistInstance.current.addPromptResponse('Type @ in the prompt to pick a connector. The connectors in this view are the World clock and DeepWiki.');
        }, 1000);
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="connector-aiassistview">
            <AIAssistViewComponent id="aiAssistView" ref={assistInstance} promptPlaceholder="Type @ for connectors" connectors={connectors} mcpServers={mcpServers} allowCustomConnectors={true} customConnectorAdd={onCustomConnectorAdd} promptRequest={onPromptRequest}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
