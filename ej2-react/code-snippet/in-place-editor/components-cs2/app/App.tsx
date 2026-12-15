import { AutoComplete, ColorPicker, ComboBox, Inject, InPlaceEditorComponent } from '@syncfusion/ej2-react-inplace-editor';
import { DatePicker, DateTimePicker, DateRangePicker, MultiSelect, Rte, Slider, TimePicker } from '@syncfusion/ej2-react-inplace-editor';
import * as React from 'react';

function App() {
  let frameWorkList = ['Android', 'JavaScript', 'jQuery', 'TypeScript', 'Angular', 'React', 'Vue', 'Ionic'];
  let multiValue = ['Android'];
  let dateModel = { placeholder: 'Select date' };
  let dateValue = new Date('11/23/2018');
  let dateTimeValue = new Date('11/23/2018 12:30 PM');
  let dropdownModel = { dataSource: frameWorkList, placeholder: 'Select frameworks' };
  let multiSelectModel = { dataSource: frameWorkList, placeholder: 'Select frameworks' };
  let maskModel = { mask: '000-000-000' };
  let numericModel = { placeholder: 'Enter number' };
  let textboxModel = { placeholder: 'Enter some text' };
  let dateRangePickerValue = [new Date('11/12/2018'), new Date('11/15/2018')];
  let rteModel = { placeholder: 'Enter your content here' };

    return (
        <div id='container'>
            <h3> Built-in components </h3>
            <table className="table-section">
            <tbody>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> DatePicker </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='date' mode='Inline' type='Date' value={dateValue} model={dateModel}>
                            <Inject services={[DatePicker]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> DateTimePicker </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='dateTime' mode='Inline' type='DateTime' value={dateTimeValue} model={dateModel}>
                            <Inject services={[DateTimePicker]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> DropDownList </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='dropDowns' mode='Inline' type='DropDownList' value='Android' model={dropdownModel}/>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> MaskedTextBox </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='masked' mode='Inline' type='Mask' value='123-345-678' model={maskModel}/>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> NumericTextBox </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='numeric' mode='Inline' type='Numeric' value={10} model={numericModel}/>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> TextBox </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='textbox' mode='Inline' type='Text' value='Andrew' model={textboxModel}/>
                    </td>
                </tr>
                </tbody>
            </table>
            <h3> Injectable Components </h3>
            <table className="table-section">
            <tbody>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> AutoComplete </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='autoComplete' mode='Inline' type='AutoComplete' value='Android' model={dropdownModel} >
                        <Inject services={[AutoComplete]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> ColorPicker </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='color' mode='Inline' type='Color' value='#81aefd'>
                        <Inject services={[ColorPicker]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> ComboBox </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='comboBox' mode='Inline' type='ComboBox' value='Android' model={dropdownModel} >
                        <Inject services={[ComboBox]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> DateRangePicker </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='dateRange' mode='Inline' type='DateRange' value={dateRangePickerValue} model={dateModel} >
                        <Inject services={[DateRangePicker]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> MultiSelect </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='multiSelect' mode='Inline' type='MultiSelect' value={multiValue} model={multiSelectModel} >
                        <Inject services={[MultiSelect]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> RTE </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='rte' mode='Inline' type='RTE' value='<p>Enter your content here</p>' model={rteModel} >
                        <Inject services={[Rte]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> Slider </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='slider' mode='Inline' type='Slider' value={20}>
                        <Inject services={[Slider]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                <tr>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> TimePicker </td>
                    <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                        <InPlaceEditorComponent id='time' mode='Inline' type='Time' value={dateValue} model={dateModel} >
                        <Inject services={[TimePicker]} />
                        </InPlaceEditorComponent>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
    );
  
};
export default App;


