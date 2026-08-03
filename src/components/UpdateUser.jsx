import { useMutation } from "@apollo/client/react";
import { UPDATE_USER } from "../graphql/mutations";
import { useState } from "react";

function UpdateUser() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");

  const [updateUser, { data, loading, error, called }] = useMutation(
    UPDATE_USER,
    { variables: { id, name } }
  );
  console.log({ data, loading, error, called });

  return (
    <div>
      UpdateUser
      <br />
      {loading && <p>Loading...</p>}
      <br />
      <input
        type="text"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter New Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={() => {
          updateUser();
        }}
      >
        Update
      </button>
      <br />
      {error && <p>Something went wrong! {error.message}</p>}
    </div>
  );
}

export default UpdateUser;
