import { MongoClient } from 'mongodb';

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function conectarDB() {
    await client.connect();
    console.log('Conexión establecida con MongoDB');
    return client.db('biblioteca');
}

export { client, conectarDB };