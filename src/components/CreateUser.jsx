import { useMutation } from "@apollo/client/react";

import { CREATE_USER } from "../graphql/mutations";

function CreateUser() {
  const [createUser, { data, loading, error, called }] =
    useMutation(CREATE_USER);
  console.log({ loading, data, error, called });

  return (
    <div>
      <button onClick={() => createUser()}>Click</button>
    </div>
  );
}

export default CreateUser;
