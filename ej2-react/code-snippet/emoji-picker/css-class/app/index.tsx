// Import the Emoji Picker.
import { EmojiPickerComponent } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    return (
        <div id='container'>
            <EmojiPickerComponent cssClass='e-custom-picker'></EmojiPickerComponent>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
