// Import the Emoji Picker.
import { EmojiPickerComponent, EmojiSelectEventArgs } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    const textarea = React.useRef<HTMLTextAreaElement>(null);
    const caret = React.useRef({ start: 0, end: 0 });

    // Stores the caret position before the focus moves to the popup.
    function onBlur(): void {
        caret.current = { start: textarea.current!.selectionStart, end: textarea.current!.selectionEnd };
    }
    // Inserts the selected emoji at the stored caret position.
    function onSelect(args: EmojiSelectEventArgs): void {
        textarea.current!.setRangeText(args.item.value, caret.current.start, caret.current.end, 'end');
        const position: number = textarea.current!.selectionStart;
        caret.current = { start: position, end: position };
    }
    // Moves the focus back to the text area.
    function onClose(): void {
        textarea.current!.focus();
    }

    return (
        <div id='container'>
            <div className="editor-row">
                <textarea id="message" ref={textarea} placeholder="Type a message" onBlur={onBlur}></textarea>
                <EmojiPickerComponent select={onSelect} close={onClose} focusOnClose={false}></EmojiPickerComponent>
            </div>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
