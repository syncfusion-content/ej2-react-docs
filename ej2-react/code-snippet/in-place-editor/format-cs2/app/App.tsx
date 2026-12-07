import { InPlaceEditorComponent, Inject, DatePicker } from '@syncfusion/ej2-react-inplace-editor';
import * as React from 'react';

function App () {
  const value : Date = new Date('11/23/2018');
  const model : object = { placeholder: 'Select date', format: 'yyyy-MM-dd' };

    return (
        <div id='container'>
            <span className="content-title"> Select date: </span>
            <InPlaceEditorComponent id='element' type='Date' value={value} model={model}>
                <Inject services={[DatePicker]} />
            </InPlaceEditorComponent>
        </div>
    );
  
}

export default App;


