import db from '../db/db.js'

export const findAll = async (minValor, maxValor, nome, cor, tamanho, id) => {

    let sql = 'SELECT * FROM produto';

    const conditions = [];

    const values = [];

    if (minValor){
        conditions.push('preco >= ?');
        values.push(minValor);
    }

    if (maxValor) {
        conditions.push('preco <= ?');
        values.push(maxValor);
    }

    if (nome) {
        conditions.push('LOWER(nome) LIKE ?');
        values.push(`%${nome.toLowerCase()}%`);
    }

    if (id) {
        conditions.push('idProduto = ?');
        values.push(id);
    }

    if (cor) {
        conditions.push('cor = ?')
        values.push(cor)
    }

    if (tamanho) {
        conditions.push('tamanho = ?')
        values.push(tamanho)
    }

    if (conditions.length > 0) {
        sql += ' WHERE ' + conditions.join(' AND ');
    }

    const [rows] = await db.query(sql, values);
    return rows;
}

// export const create = async (produtoData) => {
//     const novoProduto = await db.query('INSERT INTO produto SET ?', produtoData);
//     return novoProduto;
// };

export const create = async (produtoData) => {
    const novoProduto = await db.query('INSERT INTO produto SET ?', produtoData);
    return novoProduto;
};

export const update = async (idProduto, produtoData) => {
    const [result] = await db.query('UPDATE produto SET ? WHERE idProduto = ?', [produtoData, idProduto]); 
    return result.affectedRows >  0;   
};

export const remove = async (idProduto) => {
    const [result] = await db.query('DELETE FROM produto WHERE idProduto = ?', [idProduto]);
    return result.affectedRows > 0;
};