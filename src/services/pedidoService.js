import db from "../db/db.js";

export const findAll = async () => {
    const[result] = await db.query('SELECT * FROM pedido');
    return result;
};

export const findById = async (idPedido) => {
    const [result] = await db.query('SELECT * FROM pedido WHERE idPedido = ?', [idPedido]);
    return result;
}

export const findByData = async (datapedido) => {
    const [result] = await db.query('SELECT * FROM pedido WHERE datapedido = ?', [datapedido]);
    return result;
}

export const create = async (pedidoData) => {
    const novoPedido = await db.query('INSERT INTO pedido SET ?', pedidoData);
    return novoPedido;
};

export const update = async (idPedido, pedidoData) => {
    const [result] = await db.query('UPDATE pedido SET ? WHERE idPedido = ?', [pedidoData, idPedido]); 
    return result.affectedRows >  0;   
};

export const remove = async (idPedido) => {
    const [result] = await db.query('DELETE FROM pedido WHERE idPedido = ?', [idPedido]);
    return result.affectedRows > 0;
};