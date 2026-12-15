import { AIAssistViewComponent, CheckpointRestoreEventArgs, PromptRequestEventArgs, ResponseWriter } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {

    const readme = React.useRef<string>('Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.');
    const snapshots = React.useRef<{ [key: string]: string }>({});
    const snapshotCount = React.useRef<number>(0);

    const applyEdit = (writer: ResponseWriter, change: string, text: string) => {
        const before = readme.current;
        snapshotCount.current += 1;
        const id = 'readme-' + snapshotCount.current;
        snapshots.current[id] = before;
        writer.addCheckpoint('Before: ' + change, id);
        readme.current = text;
        writer.addDiff({ path: 'README.md', before: before, after: text });
    };

    const onPromptRequest = (args: PromptRequestEventArgs) => {
        const writer = args.responseWriter;
        if ((args.prompt || '').toLowerCase().indexOf('title') !== -1) {
            applyEdit(writer, 'rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
        }
        setTimeout(() => {
            writer.addPromptResponse('I rewrote the title of the README. Choose Restore on the checkpoint to put the previous text back.', true);
        }, 1000);
    };

    const onCheckpointRestore = (args: CheckpointRestoreEventArgs) => {
        const saved = snapshots.current[args.checkpointId];
        if (saved === undefined) {
            args.cancel = true;
            return;
        }
        readme.current = saved;
    };

    return (
        // specifies the tag for render the AI AssistView component
        <div className="checkpoints-aiassistview">
            <AIAssistViewComponent id="aiAssistView" promptRequest={onPromptRequest} checkpointRestore={onCheckpointRestore} showCheckpoints={true} promptSuggestions={['Rewrite the title of the README']}></AIAssistViewComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
