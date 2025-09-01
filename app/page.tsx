'use client';

import { Table } from 'antd';

export default function TableBasic() {
  // Define columns
  const columns = [
    {
      title: 'Nama',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Kelas',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: 'Skor',
      dataIndex: 'score',
      key: 'score',
    },
  ];

  // Define dataSource with 5 students
  const dataSource = [
    { key: '1', name: 'jamal', class: '11B', score: 88 },
    { key: '2', name: 'yanto', class: '11B', score: 92 },
    { key: '3', name: 'bagas', class: '11B', score: 75 },
    { key: '4', name: 'agus', class: '11B', score: 95 },
    { key: '5', name: 'denis', class: '11B', score: 81 },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>skor murid</h2>
      <Table columns={columns} dataSource={dataSource} pagination={false} />
    </div>
  );
}
