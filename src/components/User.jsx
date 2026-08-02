import { useState } from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_USER = gql`
  query getUser($id: ID!) {
    user(id: $id) {
      id
      name
      phone
    }
  }
`;

function User() {
  const [id, setId] = useState(1);
  const { loading, data, error } = useQuery(GET_USER, { variables: { id } });
  console.log({ loading, data, error });

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h3>Something went wrong ! {error.message}</h3>;

  return (
    <div>
      User
      <input
        type="text"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter ID"
      />
      {data.user.name}
    </div>
  );
}

export default User;
