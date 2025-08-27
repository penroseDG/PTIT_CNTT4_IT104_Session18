import React, { useMemo } from 'react';

type User = {
  id: number,
  name: string,
  age: number
}

export default function EXERCISE02() {
  const user: User[] = [
    { id: 1, name: "Đào Trí Đức", age: 21 },
    { id: 2, name: "Trang Ăn Cứt", age: 20 },
    { id: 3, name: "Bun", age: 8 },
  ];

  const filterUser = useMemo(() => {
    return user.filter((item) => item.age >= 18);
  }, [user]);

  return (
    <div>
      <h2>Danh sách người trên 18 tuổi</h2>
      <ul>
        {filterUser.map((u) => (
          <li key={u.id}>
            {u.name} - {u.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  )
}
