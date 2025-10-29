const { danoVersus } = require('./DañoVersus')



const estados = (ps1, ps2, p1Id, p2Id) => {
    if (ps1 <= 0 && ps2 <= 0) return { estado: 'empate', ganador_id: null }
    if (ps1 <= 0) return { estado: 'finalizado', ganador_id: p2Id }
    if (ps2 <= 0) return { estado: 'finalizado', ganador_id: p1Id }
    return { estado: 'en progreso', ganador_id: null }
}


const realizarTurno = (combate, p1, p2, ataque1, ataque2) => {
    let dano1 = 0
    let dano2 = 0

    if (ataque1) {
        const mov1 = p1.movimientos.find(m => m.nombre === ataque1)
        if (!mov1) throw new Error('Movimiento inválido para oponente1')
        dano1 = danoVersus(p1, mov1, p2)
    }
    if (ataque2) {
        const mov2 = p2.movimientos.find(m => m.nombre === ataque2)
        if (!mov2) throw new Error('Movimiento inválido para oponente2')
        dano2 = danoVersus(p2, mov2, p1)
    }

    const ps1 = Math.max(0, combate.ps1_actuales - dano2)
    const ps2 = Math.max(0, combate.ps2_actuales - dano1)

    const { estado, ganador_id } = estados(ps1, ps2, p1.id, p2.id)

    return {
        dano1,
        dano2,
        ps1,
        ps2,
        estado,
        ganador_id,
        ataques: { oponente1: ataque1 || null, oponente2: ataque2 || null }
    }
}

module.exports = { realizarTurno }