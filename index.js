import { buildSchema } from 'graphql';
import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import cors from 'cors';

//! GraphQL - Язык запросов на основе схемы, чтобы запрашивать то что нужно + кодогенерация типов на Frontend

const schema = buildSchema(`
type User {
  id:ID
  username:String
  age:Int
  posts: [Post]
}

type Post {
  id:ID
  title:String
  content:String
}

input UserInput {
  id: ID
  username: String
  age: Int
  posts: [PostInput]
}

input PostInput {
  id: ID
  title: String
  content: String
}


type Query {
  getAllUsers: [User]
  getUser(id: ID): User
}


type Mutation {
  createUser(input: UserInput): User
}
`);


const users = [
  {
    id: 1,
    username: "John Doe",
    age: 30,
    posts: [
      {
        id: 1,
        title: "Hello world",
        content: "This is my first post",
      },
    ],
  },
  {
    id: 2,
    username: "Jane Doe",
    age: 25,
    posts: [
      {
        id: 2,
        title: "Hello world",
        content: "This is my first post",
      },
    ],
  },
];


const app = express();
app.use(cors())


const root = {
  // query
  getAllUsers: () => {
    return users
  },
  getUser: ({ id }) => {
    return users.find(user => user.id === Number(id))
  },

  // mutation
  createUser: ({ input }) => {
    const id = new Date().toLocaleString()
    const newUser = {
      id, ...input
    }
    users.push(newUser)
    return newUser
  }

}


app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}))

app.listen(3000, () => console.log('http://localhost:3000/graphql'))