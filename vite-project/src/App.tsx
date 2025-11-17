import { ApolloClient, gql, InMemoryCache } from "@apollo/client";
import { createHttpLink } from "@apollo/client";
import { ApolloProvider, useMutation, useQuery } from "@apollo/client/react";
import type { CreateUserLokiMutation, CreateUserLokiMutationVariables, GetAllUsersLokiQuery } from "./gql/graphql";
// ✅ Сгенерированные типы (после codegen)
// ! GetAllUsersLokiQuery; npx graphql-codegen

// ✅ GraphQL запрос
export const GET_ALL_USERS = gql`
    query GetAllUsersLoki {
        getAllUsers {
            id
            username
            age
            posts {
                id
                title
            }
        }
    }
`;

// «Эта мутация принимает переменную $input типа UserInput, которую потом передадим в поле createUser как input
const CREATE_USER = gql`
    mutation CreateUserLoki($input: UserInput) {
        createUser(input: $input) {
            id
            username
            age
            posts {
                id
                title
            }
        }
    }
`;

// ✅ Apollo Client
const link = createHttpLink({
    uri: "http://localhost:3000/graphql",
});
const client = new ApolloClient({
    link, // твой GraphQL endpoint
    cache: new InMemoryCache(),
});

function Todos() {
    // ✅ типизация по сгенерированному интерфейсу
    const { data, loading, error } = useQuery<GetAllUsersLokiQuery>(GET_ALL_USERS);
    console.log("data: ", data);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <ul>
            {data?.getAllUsers?.map((obj) => {
                if (!obj) return null; // or return a fallback UI

                return (
                    <li key={obj.id}>
                        {obj.id}✅ {obj.username}
                    </li>
                );
            })}
        </ul>
    );
}

function AddUser() {
    // тип данных которых вернет сервер после мутации и тип аргументов которые передаем в мутацию
    const [createUser, { data, loading, error }] = useMutation<CreateUserLokiMutation, CreateUserLokiMutationVariables>(
        CREATE_USER,
    );
    console.log("data: ", data);

    const handleClick = async () => {
        try {
            const result = await createUser({
                variables: {
                    input: {
                        username: "Alice",
                        age: 22,
                        posts: [
                            {
                                id: "3",
                                title: "Hello world",
                                content: "This is my first post",
                            },
                        ],
                    },
                },
            });
            console.log("Created user:", result.data?.createUser);
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div>
            <button onClick={handleClick} disabled={loading}>
                Add User
            </button>
            {error && <p>Error: {error.message}</p>}
            {data && <p>Created user: {data.createUser?.username}</p>}
        </div>
    );
}

export default function App() {
    return (
        <ApolloProvider client={client}>
            <Todos />
            <AddUser />
        </ApolloProvider>
    );
}
