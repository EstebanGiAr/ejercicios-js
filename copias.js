const pedido = {
  id: 1,
  cliente: 'Ana',
  items: ['café', 'pan'],
};

function agregarItem(pedido, item) {
  // Devuelve un pedido NUEVO con el item agregado al final.
  // Regla: el pedido original y su arreglo items no se pueden tocar.

  
const nuevoPedido = { ...pedido, items: [...pedido.items, item] };
return nuevoPedido;
}

const nuevo = agregarItem(pedido, 'jugo');

console.log(pedido.items);                 // esperado: ['café', 'pan']
console.log(nuevo.items);                  // esperado: ['café', 'pan', 'jugo']
console.log(pedido === nuevo);             // esperado: false
console.log(pedido.items === nuevo.items); // esperado: false