// Import the Emoji Picker.
import { EmojiPickerComponent, EmojiPickerItemModel } from '@syncfusion/ej2-react-emoji-picker';
import * as React from 'react';
import * as ReactDom from 'react-dom';

// To render the Emoji Picker.
function App() {
    // Items without a groupBy value are shown in one flat grid.
    const items: EmojiPickerItemModel[] = [
        { value: '👍', name: 'thumbs up', keywords: ['like', 'yes'] },
        { value: '❤️', name: 'red heart', keywords: ['love'] },
        { value: '😂', name: 'face with tears of joy', keywords: ['laugh'] },
        { value: '😮', name: 'face with open mouth', keywords: ['wow', 'surprise'] },
        { value: '😢', name: 'crying face', keywords: ['sad'] },
        { value: '🎉', name: 'party popper', keywords: ['celebrate', 'tada'] }
    ];

    return (
        <div id='container'>
            <EmojiPickerComponent items={items} enableSearch={false} showRecent={false}></EmojiPickerComponent>
        </div>
    );
}
export default App;
ReactDom.render(<App />, document.getElementById('element'));
