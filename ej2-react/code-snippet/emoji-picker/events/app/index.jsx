// Import the Emoji Picker.
import { EmojiPickerComponent } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    function onCreated() {
        console.log('created');
    }
    function onBeforeOpen(args) {
        console.log('beforeOpen', args);
    }
    function onOpen(args) {
        console.log('open', args);
    }
    function onBeforeClose(args) {
        console.log('beforeClose', args);
    }
    function onClose(args) {
        console.log('close', args);
    }
    function onSelect(args) {
        console.log('select', args);
    }
    function onSearch(args) {
        console.log('search', args);
    }
    function onDestroyed() {
        console.log('destroyed');
    }

    return (
        <div id='container'>
            <EmojiPickerComponent created={onCreated} beforeOpen={onBeforeOpen} open={onOpen} beforeClose={onBeforeClose} close={onClose} select={onSelect} search={onSearch} destroyed={onDestroyed}></EmojiPickerComponent>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
