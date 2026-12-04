import axios from "axios";


export type UserRole = "ADMIN" | "USER";


export interface CreateUserPayload {
name: string;
email: string;
password: string;
role: UserRole;
address: {
cep: string;
street: string;
number: number;
complement?: string | null;
neighborhood: string;
city: string;
state: string;
};
}


export async function createUser(payload: CreateUserPayload) {
const { data } = await axios.post("/users", payload);
return data;
}