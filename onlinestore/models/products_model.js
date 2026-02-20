const db=require('../database');

const products={
    getAll(callBack){
        return db.query("SELECT * FROM products",callBack);
    },
    getOne(idP, callBack){
        return db.query("SELECT * FROM products WHERE id_products=?",[idP],callBack);
    },
    add(newP, callBack){
        return db.query("INSERT INTO products (name,price,saldo) VALUES (?,?,?)",
        [
            newP.name,
            newP.price,
            newP.saldo
        ], callBack);
    }
}

module.exports=products;