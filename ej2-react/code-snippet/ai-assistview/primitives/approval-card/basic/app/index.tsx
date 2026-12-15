import { ApprovalCardPrimitive } from '@syncfusion/ej2-react-interactive-chat';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

function App() {
    const hostRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const timers: number[] = [];

        // The application owns the state: a simulated backend records the decision after a short delay.
        const card: any = new ApprovalCardPrimitive({
            title: 'Send email',
            subtitle: 'Support agent',
            risk: 'Medium',
            approveText: 'Send',
            reason: 'The customer asked for a refund confirmation.',
            affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
            args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.' },
            preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
            editableFields: [
                { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
                { key: 'subject', label: 'Subject', required: true },
                { key: 'body', label: 'Body', type: 'MultilineText' }
            ],
            resolvedText: { Approved: 'Sent' },
            decision: (args: any): void => {
                timers.push(window.setTimeout((): void => {
                    card.setProperties({
                        state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                        resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
                    });
                }, 900));
            }
        }, hostRef.current);

        return (): void => {
            timers.forEach((id: number): void => window.clearTimeout(id));
            card.destroy();
        };
    }, []);

    return (
        // specifies the host element for the Approval Card primitive
        <div className="primitive-approval-card">
            <section className="demo-section">
                <div ref={hostRef}></div>
            </section>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('container'));
