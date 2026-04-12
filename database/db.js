import * as SQLite from 'expo-sqlite';

let db = null

export async function openDB()
{
    if(!db)
        db = await SQLite.openDatabaseAsync('product.db');
    return db;
}


export async function initDB() 
{
    const database = await openDB();
    await database.execAsync(`
        CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY,
        title TEXT,
        price REAL,
        image TEXT
        );    
    `);
}

export async function insertProduct(id, title, price, image)
{
    const database = await openDB();
    const result = await database.runAsync(
        `INSERT OR IGNORE INTO products (id, title, price, image) VALUES (?, ?, ?, ?);`,
        [id, title, price, image]
    );
    return result.lastInsertRowId;
}

export async function getProducts() 
{
    const database = await openDB();
    const rows = await database.getAllAsync(`SELECT * FROM products;`);
    return rows;
}

export async function deleteProduct(id) 
{
    const database = await openDB();
    await database.runAsync(`DELETE FROM products WHERE id = ?;`, [id]);    
}