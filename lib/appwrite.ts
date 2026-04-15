import { Client, Account, Databases } from "appwrite";

const client = new Client()
    .setEndpoint("https://sgp.cloud.appwrite.io/v1")
    .setProject("69d74f1e00397c273846");

const account = new Account(client);
const databases = new Databases(client);

export { client, account, databases };
