import { InPlaceEditorComponent, ValidateEventArgs, Inject, DatePicker } from '@syncfusion/ej2-react-inplace-editor';
import * as React from 'react';

class App extends React.Component<{},{}> {
  public model = { placeholder: 'Select date' };
  public textboxvalidation = { Today: { required: true } };
  public datevalidation = { TodayCustom: { required: true } };

  public validating(e: ValidateEventArgs): void {
    e.errorMessage = 'Field should not be empty';
  }

  public render() {
    return (
        <div id='container'>
          <table className="table-section">
            <tbody>
              <tr>
                  <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> Default Error Message </td>
                  <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                      <InPlaceEditorComponent id='textBox' mode='Inline' type='Date' name='Today' emptyText='dd/mm/yyyy' model={this.model} validationRules={this.textboxvalidation}>
                          <Inject services={[DatePicker]} />
                      </InPlaceEditorComponent>
                  </td>
              </tr>
              <tr>
                  <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6 control-title"> Customized Error Message </td>
                  <td className="col-lg-6 col-md-6 col-sm-6 col-xs-6">
                      <InPlaceEditorComponent id='date' mode='Inline' type='Date' name='TodayCustom' emptyText='dd/mm/yyyy' model={this.model} validationRules={this.datevalidation}  validating={ this.validating = this.validating.bind(this) }>
                          <Inject services={[DatePicker]} />
                      </InPlaceEditorComponent>
                  </td>
              </tr>
            </tbody>
          </table>
        </div>
    );
  }
}

export default App;


