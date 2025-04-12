import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5174/')
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Data:</h1>
      {data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
};