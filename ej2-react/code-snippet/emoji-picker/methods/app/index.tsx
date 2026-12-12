// Import the Emoji Picker.
import { EmojiPickerComponent } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    let emojiPicker: EmojiPickerComponent;

    return (
        <div id='container'>
            <div className="method-buttons">
                <button className="e-btn" onClick={() => emojiPicker.show()}>Show</button>
                <button className="e-btn" onClick={() => emojiPicker.hide()}>Hide</button>
                <button className="e-btn" onClick={() => emojiPicker.toggle()}>Toggle</button>
            </div>
            <EmojiPickerComponent ref={(scope) => { emojiPicker = scope; }}></EmojiPickerComponent>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
