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

const UPDATE_USER = gql`
  mutation updateUser($name: String!, $id: ID!) {
    updateUser(id: $id, input: { name: $name }) {
      id
      name
      email
      phone
    }
  }
`;

const DELETE_USER = gql`
  mutation deleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

export { CREATE_USER, UPDATE_USER, DELETE_USER };
