import db from '../db/db.js';

export const listarTodos = async () => {
    const [result] = await db.query('SELECT * FROM itemPedido');
    return result;
}

export const listarporidItem = async (idItem) => {
    const [result] = await db.query('SELECT * FROM itemPedido WHERE idItem = ?', [idItem]);
    return result;
}

export const create = async (itemPedidoData) => {
    const [result] = await db.query('INSERT INTO itemPedido SET ?', [itemPedidoData]);
    return result;
};

export const update = async (idItemPedido, itemPedidoData) => {
    const [result] = await db.query('UPDATE itemPedido SET ? WHERE idItem = ?', [itemPedidoData, idItemPedido]);
    return result.affectedRows > 0;
}

export const remove = async (idItemPedido) => {
    const [result] = await db.query('DELETE FROM itemPedido WHERE idItem = ?', [idItemPedido]);
    return result.affectedRows > 0;
}
