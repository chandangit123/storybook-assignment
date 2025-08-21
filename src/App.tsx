import { useState } from 'react';
import { InputField } from './components/InputField';
import { DataTable } from './components/DataTable';

type User = { id: number; name: string; email: string; age: number };

const data: User[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@math.io', age: 36 },
  { id: 2, name: 'Alan Turing', email: 'alan@ace.uk', age: 41 },
  { id: 3, name: 'Grace Hopper', email: 'grace@navy.mil', age: 85 },
];

function App() {
  const [value, setValue] = useState('');
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-zinc-950 dark:text-zinc-100 p-6 space-y-8">
      <div className="max-w-md space-y-4">
        <h1 className="text-2xl font-semibold">InputField Demo</h1>
        <InputField
          label="Email"
          placeholder="you@example.com"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="We’ll never share your email."
          clearable
        />
        <InputField label="Password" type="password" placeholder="••••••" />
        <InputField label="Invalid" invalid errorMessage="This field is required." />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">DataTable Demo</h2>
        <DataTable<User>
          data={data}
          columns={[
            { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
            { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
            { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
          ]}
          selectable
          selectionMode="multiple"
        />
      </div>
    </div>
  );
}
export default App;
