import db from "../db/db.js";

export const listarCompras = async () => {
    const [result] = await db.query('SELECT * FROM compra');
    return result;
};

export const listarCod = async (codcompra) => {
    const [result] = await db.query('SELECT * FROM compra WHERE codcompra = ?', [codcompra]);
    return result;
}

export const create = async (compraData) => {
    const novaCompra = await db.query('INSERT INTO compra SET ?', compraData);
    return novaCompra;
};

export const update = async (codcompra, compraData) => {
    const [result] = await db.query('UPDATE compra SET ? WHERE codcompra = ?', [compraData, codcompra]); 
    return result.affectedRows >  0;   
};

export const remove = async (codcompra) => {
    const [result] = await db.query('DELETE FROM compra WHERE codcompra = ?', [codcompra]);
    return result.affectedRows > 0;
}; 