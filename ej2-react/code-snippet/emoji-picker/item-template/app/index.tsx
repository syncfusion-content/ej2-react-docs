// Import the Emoji Picker.
import { EmojiPickerComponent } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    // Renders each item with a custom element.
    const itemTemplate: string = '<span class="e-custom-emoji" title="${name}">${value}</span>';

    return (
        <div id='container'>
            <EmojiPickerComponent itemTemplate={itemTemplate}></EmojiPickerComponent>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
