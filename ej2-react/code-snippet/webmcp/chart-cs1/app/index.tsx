import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { ChartComponent, Inject, Category, ColumnSeries, LineSeries, Legend, Selection } from '@syncfusion/ej2-react-charts';
import { WebMcp, ChartWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the Chart tools once, outside components.
WebMcp.Inject(ChartWebMcp);

function App() {
    const control = useRef<ChartComponent>(null);

    // Registers the Chart while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.read', 'chart.selection.update', 'chart.view.update'],
            Editor: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.delete', 'chart.data.export', 'chart.data.read', 'chart.data.update', 'chart.selection.update', 'chart.series.delete', 'chart.series.update', 'chart.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <ChartComponent ref={control}
            primaryXAxis={ { valueType: 'Category' } }
            title="Monthly sales"
            series={[{
                    type: 'Column', name: 'Sales', xName: 'month', yName: 'sales',
                    dataSource: [{ month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 }, { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 }]
                }]}>
            <Inject services={[Category, ColumnSeries, LineSeries, Legend, Selection]} />
        </ChartComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
