import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { AccumulationChartComponent, Inject, AccumulationLegend, AccumulationSelection, Export } from '@syncfusion/ej2-react-charts';
import { WebMcp, AccumulationChartWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the AccumulationChart tools once, outside components.
WebMcp.Inject(AccumulationChartWebMcp);

function App() {
    const control = useRef<AccumulationChartComponent>(null);

    // Registers the AccumulationChart while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'accumulation-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['accumulationchart.chart.read', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update'],
            Editor: ['accumulationchart.chart.export', 'accumulationchart.chart.read', 'accumulationchart.data.update', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <AccumulationChartComponent ref={control}
            title="Sales by region"
            series={[{
                    xName: 'region', yName: 'sales',
                    dataSource: [{ region: 'Asia', sales: 40 }, { region: 'Europe', sales: 30 }, { region: 'America', sales: 30 }]
                }]}>
            <Inject services={[AccumulationLegend, AccumulationSelection, Export]} />
        </AccumulationChartComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
