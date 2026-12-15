import { ListBoxComponent, Inject, VirtualScroll } from '@syncfusion/ej2-react-dropdowns';
import * as React from 'react';
import * as ReactDOM from 'react-dom';

export default class App extends React.Component<{}, {}> {
  // maps the appropriate columns to the fields property
  private fields: object = { text: 'text', value: 'id' };

  // define the array of employee records
  private records: { [key: string]: Object }[] = [];

  constructor(props) {
    super(props);
    const firstNames: string[] = [
      'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
      'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
      'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
      'Liam', 'Ella', 'Mason'
    ];

    const lastNames: string[] = [
      'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
      'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
      'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
      'Allen', 'Young', 'King', 'Scott'
    ];

    for (let i: number = 1; i <= 150; i++) {
      this.records.push({
        id: 'emp' + i,
        text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
      });
    }
  }

  public render() {
    return (
      <div>
        <h4>Select an employee:</h4>
        {/* specifies the tag for render the ListBox component with virtualization */}
        <ListBoxComponent id="listbox-virtualization" dataSource={this.records} fields={this.fields} height="300px" enableVirtualization={true}>
          <Inject services={[VirtualScroll]} />
        </ListBoxComponent>
      </div>
    );
  }
}
ReactDOM.render(<App />, document.getElementById('sample'));
