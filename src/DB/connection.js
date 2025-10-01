

import { MongoClient } from "mongodb";

export const client = new MongoClient('mongodb://localhost:27017')

export const db = client.db('myMongoDb');

export const checkConnection = () => {
    client.connect().then(res => {
        console.log(`DB connected`);

    }).catch(err => {
        console.log(`DB Fail to Connect`, err);

    })
}