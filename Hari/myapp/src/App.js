import './App.css';
import Table from './Table';

function App() {
  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Age', accessor: 'age' },
    { header: 'Country', accessor: 'country' },
    { header: 'Role', accessor: 'role' },
    { header: 'Status', accessor: 'status' }
  ];

  const data = [
    { id: 1, name: 'Alice Johnson', age: 25, country: 'USA', role: 'Developer', status: 'Active' },
    { id: 2, name: 'Bob Smith', age: 30, country: 'UK', role: 'Designer', status: 'Inactive' },
    { id: 3, name: 'Charlie Lee', age: 28, country: 'Canada', role: 'Manager', status: 'Active' },
    { id: 4, name: 'Diana Müller', age: 22, country: 'Germany', role: 'Intern', status: 'Active' },
    { id: 5, name: 'Ethan Brown', age: 35, country: 'Australia', role: 'Developer', status: 'Inactive' },
    { id: 6, name: 'Fiona Wang', age: 27, country: 'China', role: 'QA Engineer', status: 'Active' },
    { id: 7, name: 'George Ivanov', age: 32, country: 'Russia', role: 'Product Owner', status: 'Active' },
    { id: 8, name: 'Hannah Kim', age: 29, country: 'South Korea', role: 'Designer', status: 'Active' },
    { id: 9, name: 'Isabel Garcia', age: 24, country: 'Spain', role: 'Developer', status: 'Inactive' },
    { id: 10, name: 'Jack O’Neill', age: 31, country: 'Ireland', role: 'Manager', status: 'Active' }
  ];

  return (
    <div className="App">
      <Table columns={columns} data={data} />
    </div>
  );
}

export default App;
