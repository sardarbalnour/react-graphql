import { gql } from "@apollo/client";

const CREATE_USER = gql`
  mutation {
    createUser(
      input: {
        username: "aboutsardar"
        name: "sardar"
        email: "bajhdwqah@.x,x"
        phone: "09909998877"
      }
    ) {
      id
      name
      email
      phone
    }
  }
`;

export { CREATE_USER };
