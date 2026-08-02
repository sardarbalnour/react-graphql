import { useQuery } from "@apollo/client/react";

import { GET_USERS } from "../graphql/queries";

function Users() {
  const { loading, data, error } = useQuery(GET_USERS);
  console.log({ loading, data, error });

  if (loading) return <h3>Loading...</h3>;

  if (error) return <h3>Something went wrong ! {error.message}</h3>;

  return (
    <div>
      {data.users.data.map((i) => (
        <div key={i.id} style={{background:"silver",margin:"15px"}}>
          <h2>{i.name}</h2>
          <p>{i.email}</p>
          <p>{i.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default Users;
