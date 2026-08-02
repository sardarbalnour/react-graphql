import { gql } from "@apollo/client";

const CREATE_USER = gql`
  mutation createUser(
    $name: String!
    $username: String!
    $email: String!
    $phone: String!
  ) {
    createUser(
      input: { username: $username, name: $name, email: $email, phone: $phone }
    ) {
      id
      name
      email
      phone
    }
  }
`;

export { CREATE_USER };
