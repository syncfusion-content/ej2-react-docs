import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { RangeNavigatorComponent, Inject, DateTime, AreaSeries, PeriodSelector } from '@syncfusion/ej2-react-charts';
import { WebMcp, RangeNavigatorWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the RangeNavigator tools once, outside components.
WebMcp.Inject(RangeNavigatorWebMcp);

function App() {
    const control = useRef<RangeNavigatorComponent>(null);

    // Registers the RangeNavigator while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'range-selector',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['rangeNavigator.data.read', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update'],
            Editor: ['rangeNavigator.chart.export', 'rangeNavigator.chart.print', 'rangeNavigator.data.read', 'rangeNavigator.data.update', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <RangeNavigatorComponent ref={control}
            valueType="DateTime"
            series={[{
                    type: 'Area', xName: 'x', yName: 'y',
                    dataSource: Array.apply(null, Array(90)).map((v: unknown, i: number) => {
                        return { x: new Date(2026, 0, 1 + i), y: 20 + (i % 10) };
                    })
                }]}>
            <Inject services={[DateTime, AreaSeries, PeriodSelector]} />
        </RangeNavigatorComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
