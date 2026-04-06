import { conectarDB } from './conexionMongo.js';

const clienteService = {
    async insertarCliente(cliente) {
        const db = await conectarDB();
        const resultado = await db.collection('clientes').insertOne(cliente);
        console.log('Cliente insertado con id:', resultado.insertedId);
    },

    async mostrarClientes() {
        const db = await conectarDB();
        const clientes = await db.collection('clientes').find().toArray();
        console.log('Lista de clientes:');
        console.log(clientes);
    },

    async buscarClientesPorCiudad(ciudad) {
        const db = await conectarDB();
        const clientes = await db.collection('clientes').find({ ciudad }).toArray();
        console.log(`Clientes de ${ciudad}:`);
        console.log(clientes);
    },

    async actualizarCiudad(nombre, nuevaCiudad) {
        const db = await conectarDB();
        const resultado = await db.collection('clientes').updateOne(
            { nombre },
            { $set: { ciudad: nuevaCiudad } }
        );
        console.log('Clientes actualizados:', resultado.modifiedCount);
    },

    async eliminarCliente(nombre) {
        const db = await conectarDB();
        const resultado = await db.collection('clientes').deleteOne({ nombre });
        console.log('Clientes eliminados:', resultado.deletedCount);
    }
};

export { clienteService };