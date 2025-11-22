import React, { useEffect, useState } from "react";

const User = () => {
  const [userList, setUserList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchUser() {
      try {
        setIsLoading(true);
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
        console.log();
        if (data?.users) {
          setUserList(data.users);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchUser();
  }, []);
  return (
    <div>
      <h1>All Users Lists</h1>
      <button>Fetch Users List</button>
      <ul>
        {isLoading ? (
          <h1>Loading ...</h1>
        ) : userList && userList.length > 0 ? (
          userList.map((el) => {
            return (
              <li key={el.id}>
                <h4>
                  {el.firstName} {el.lastName}
                </h4>
              </li>
            );
          })
        ) : (
          <h1>no user found</h1>
        )}
      </ul>
    </div>
  );
};

export default User;
