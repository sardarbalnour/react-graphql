import { useState } from "react";
import { useLazyQuery } from "@apollo/client/react";

import { GET_USER } from "../graphql/queries";

function UserOnClick() {
  const [id, setId] = useState(1);

  const [getUser, { loading, data, error, called }] = useLazyQuery(GET_USER);

  console.log({ loading, data, error, called });

  const clickHandler = () => {
    getUser({ variables: { id } });
  };

  return (
    <div>
      <input
        type="text"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter ID"
      />
      <button onClick={clickHandler}>Get User By ID</button>
      {loading && <h2>Loading...</h2>}
      {error && <h3>Something went wrong ! {error.message}</h3>}
      {data && (
        <>
          <h3>{data.user.name}</h3>
        </>
      )}
    </div>
  );
}

export default UserOnClick;
