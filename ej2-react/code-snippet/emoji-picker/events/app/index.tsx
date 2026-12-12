// Import the Emoji Picker.
import { EmojiPickerComponent, EmojiPickerBeforeOpenCloseEventArgs, EmojiPickerOpenCloseEventArgs, EmojiSearchEventArgs, EmojiSelectEventArgs } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    function onCreated(): void {
        console.log('created');
    }
    function onBeforeOpen(args: EmojiPickerBeforeOpenCloseEventArgs): void {
        console.log('beforeOpen', args);
    }
    function onOpen(args: EmojiPickerOpenCloseEventArgs): void {
        console.log('open', args);
    }
    function onBeforeClose(args: EmojiPickerBeforeOpenCloseEventArgs): void {
        console.log('beforeClose', args);
    }
    function onClose(args: EmojiPickerOpenCloseEventArgs): void {
        console.log('close', args);
    }
    function onSelect(args: EmojiSelectEventArgs): void {
        console.log('select', args);
    }
    function onSearch(args: EmojiSearchEventArgs): void {
        console.log('search', args);
    }
    function onDestroyed(): void {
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
