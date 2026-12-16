import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { StockChartComponent, Inject, DateTime, CandleSeries, LineSeries, HiloSeries, SmaIndicator, Trendlines, Export } from '@syncfusion/ej2-react-charts';
import { WebMcp, StockChartWebMcp, useWebMcp } from '@syncfusion/ej2-react-webmcp';

// Load the StockChart tools once, outside components.
WebMcp.Inject(StockChartWebMcp);

function App() {
    const control = useRef<StockChartComponent>(null);

    // Registers the StockChart while App is mounted, and removes it on unmount.
    useWebMcp(control, {
        name: 'stock-chart',
        context: () => ({ userId: 'u-101', roles: ['Reader'] }),
        rolePermissions: {
            Reader: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.view.update'],
            Editor: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.data.replace', 'stockChart.data.update', 'stockChart.view.update']
        },
        onApprove: async (request) => confirm(`Allow ${request.tool}?`)
    });

    return (
        <StockChartComponent ref={control}
            primaryXAxis={ { valueType: 'DateTime' } }
            height="400px"
            series={[{
                    type: 'Candle', xName: 'x', open: 'open', high: 'high', low: 'low', close: 'close', volume: 'volume',
                    dataSource: Array.apply(null, Array(60)).map((v: unknown, i: number) => {
                        return { x: new Date(2026, 0, 1 + i), open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i, volume: 1000 + i };
                    })
                }]}>
            <Inject services={[DateTime, CandleSeries, LineSeries, HiloSeries, SmaIndicator, Trendlines, Export]} />
        </StockChartComponent>
    );
}
export default App;

createRoot(document.getElementById('sample') as HTMLElement).render(<App />);
