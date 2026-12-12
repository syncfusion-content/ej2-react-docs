// Import the Emoji Picker.
import { EmojiPickerComponent } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    let emojiPicker;
    // Opens or closes the popup from the custom trigger.
    function onTriggerClick() {
        emojiPicker.toggle();
    }

    return (
        <div id='container'>
            <button id="emoji-trigger" className="e-btn" onClick={onTriggerClick}>Add reaction</button>
            <EmojiPickerComponent ref={(scope) => { emojiPicker = scope; }} showButton={false} relateTo='#emoji-trigger'></EmojiPickerComponent>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
