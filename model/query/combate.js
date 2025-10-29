const { getDb } = require('../../config/connecDb')


const getListCombatesAll = ()=>{
    const db = getDb()
    const data = new Promise((resolve,reject)=>{
        db.all('SELECT * FROM combate',[],(err,rows)=>{
            if(err){
                reject(err)
                return
            }
            resolve(rows)
        })
    })
    return data
}


const getCombateById = (id) => {
    const db = getDb()
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM combate WHERE id = ?', [id], (err, row) => {
            if (err) return reject(err)
            resolve(row)
        })
    })
}
const createCombates = async (oponente1, oponente2) => {
    const db = getDb()

    const getPsTotales = (id) => new Promise((resolve, reject) => {
        db.get('SELECT id, ps_totales FROM pokemon WHERE id = ?', [id], (err, row) => {
            if (err) return reject(err);
            resolve(row);
        })
    })

    const p1 = await getPsTotales(oponente1)
    const p2 = await getPsTotales(oponente2)

    if (!p1 || !p2) {
        throw new Error('Pokemon not found')
    }

    const insert = () => new Promise((resolve, reject) => {
        db.run(
            'INSERT INTO combate (pokemon1_id, pokemon2_id, ps1_actuales, ps2_actuales, estado) VALUES (?,?,?,?,\'en progreso\')',
            [oponente1, oponente2, p1.ps_totales, p2.ps_totales],
            function (err) {
                if (err) return reject(err);
                resolve(this.lastID)
            }
        )
    })

    const id = await insert()
    const combate = await getCombateById(id)
    return combate
}


const updateCombates = async (id, { ps1_actuales, ps2_actuales, estado, ganador_id }) => {
    const db = getDb()
    const doUpdate = () => new Promise((resolve, reject) => {
        db.run(
            'UPDATE combate SET ps1_actuales = ?, ps2_actuales = ?, estado = ?, ganador_id = ?, actualizado_en = CURRENT_TIMESTAMP WHERE id = ?',
            [ps1_actuales, ps2_actuales, estado, ganador_id ?? null, id],
            function (err) {
                if (err) return reject(err)
                resolve(this.changes)
            }
        )
    })
    await doUpdate()
    const updated = await getCombateById(id)
    return updated
}

module.exports = {
    createCombates,
    updateCombates,
    getCombateById,
    getListCombatesAll
}