import { ConversationManagerPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from "react-dom";

function App() {
    const historyRef = React.useRef<HTMLDivElement>(null);
    const managerRef = React.useRef<any>(null);
    const [title, setTitle] = React.useState<string>('Plan the product launch');
    const [messages, setMessages] = React.useState<string[]>(['Draft the launch checklist.', 'Review the pricing page.']);

    React.useEffect(() => {
        const HOUR = 3600000;
        let store: any[] = [
            { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
            { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
            { id: 'c3', title: 'Weekly report draft', updatedAt: Date.now() - 3 * 24 * HOUR },
            { id: 'c4', title: 'Old budget notes', updatedAt: Date.now() - 40 * 24 * HOUR, archived: true }
        ];
        let nextId = 5;

        const manager: any = new ConversationManagerPrimitive({
            conversations: store.slice(),
            activeId: 'c1',
            headerTitle: 'Contoso Copilot',
            select: (args) => {
                const item = store.filter((entry) => entry.id === args.id)[0];
                setTitle(item ? item.title : 'No conversation open');
                setMessages(['Select a conversation to see its messages.']);
            },
            create: () => {
                const id = 'c' + nextId++;
                store = [{ id: id, title: 'New chat', updatedAt: Date.now() }].concat(store);
                manager.conversations = store.slice();
                manager.activeId = id;
                setTitle('New chat');
                setMessages([]);
            },
            rename: (args) => {
                store = store.map((entry) => entry.id === args.id ? Object.assign({}, entry, { title: args.title }) : entry);
                manager.conversations = store.slice();
            },
            pin: (args) => {
                store = store.map((entry) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { pinned: !!args.pinned }) : entry);
                manager.conversations = store.slice();
            },
            archive: (args) => {
                store = store.map((entry) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { archived: true }) : entry);
                manager.conversations = store.slice();
            },
            restore: (args) => {
                store = store.map((entry) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { archived: false }) : entry);
                manager.conversations = store.slice();
            },
            delete: (args) => {
                store = store.filter((entry) => args.ids.indexOf(entry.id) === -1);
                manager.conversations = store.slice();
            }
        });
        manager.appendTo(historyRef.current);
        managerRef.current = manager;
        return () => manager.destroy();
    }, []);

    const onOpen = () => managerRef.current.toggle(true);

    return (
        // specifies the tag for render the Conversation Manager primitive as a sidebar
        <div className="primitive-conversation-manager">
            <div className="demo-shell">
                <div ref={historyRef}></div>
                <div className="e-main-content">
                    <div className="demo-bar">
                        <button type="button" className="e-btn" onClick={onOpen}>Chats</button>
                        <strong>{title}</strong>
                    </div>
                    <div className="demo-chat" aria-live="polite">
                        {messages.map((text, index) => <p key={index}>{text}</p>)}
                    </div>
                </div>
            </div>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
