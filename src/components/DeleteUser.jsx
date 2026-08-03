import { useMutation } from "@apollo/client/react";
import { DELETE_USER } from "../graphql/mutations";
import { useState } from "react";

function DeleteUser() {
  const [id, setId] = useState("");

  const [deleteUser, { data, loading, called, error }] = useMutation(
    DELETE_USER,
    { variables: { id } }
  );
  console.log({ data, loading, called, error });

  return (
    <div>
      DeleteUser
      {loading && <h3>Loading...</h3>}
      <br />
      <input type="text" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={() => deleteUser()}>Remove User</button>
    </div>
  );
}

export default DeleteUser;
