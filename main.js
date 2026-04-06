import { client } from './conexionMongo.js';
import { clienteService } from './clienteService.js';

async function main() {
    try {
        console.log('INSERTANDO CLIENTE');
        await clienteService.insertarCliente({
            nombre: 'Carlos',
            edad: 28,
            ciudad: 'Gáldar',
            socio_activo: true
        });

        console.log('MOSTRANDO CLIENTES');
        await clienteService.mostrarClientes();

        console.log('CLIENTES DE GÁLDAR');
        await clienteService.buscarClientesPorCiudad('Gáldar');

        console.log('ACTUALIZANDO CIUDAD DE CARLOS');
        await clienteService.actualizarCiudad('Carlos', 'Arinaga');

        console.log('ELIMINANDO CARLOS');
        await clienteService.eliminarCliente('Carlos');

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await client.close();
        console.log('Conexión cerrada');
    }
}

main();