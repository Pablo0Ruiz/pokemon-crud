const swaggerJsdoc = require('swagger-jsdoc')
const path = require('path')



const options = {
    definition: {
        openapi: "3.1.0",
        info: {
            title: "POKEMON API - Express API with Swagger (OpenAPI 3.0)",
            version: "0.1.0",
            description:
                "This is a CRUD API application made with Express and documented with Swagger",
            license: {
                name: "MIT",
                url: "https://spdx.org/licenses/MIT.html",
            },
            contact: {
                name: "Kenyi",
                email: "kenyi.rui22@gmail.com",
            },
        },
        servers: [
            {
                url: "http://localhost:3000",
            },
        ],
        components: {
            schemas: {
                pokemon: {
                    type: "object",
                    required: [
                        "nombre",
                        "nivel",
                        "tipo",
                        "ps_actuales",
                        "ps_totales",
                        "ataque_base",
                        "defensa_base",
                        "atq_esp_base",
                        "def_esp_base",
                        "velocidad_base"
                    ],
                    properties: {
                        nombre: {
                            type: "string",
                            example: "Pikachu"
                        },
                        nivel: {
                            type: "integer",
                            example: 12
                        },
                        tipo: {
                            type: "string",
                            example: "electrico"
                        },
                        ps_actuales: {
                            type: "integer",
                            example: 30
                        },
                        ps_totales: {
                            type: "integer",
                            example: 35
                        },
                        ataque_base: {
                            type: "integer",
                            example: 55
                        },
                        defensa_base: {
                            type: "integer",
                            example: 40
                        },
                        atq_esp_base: {
                            type: "integer",
                            example: 50
                        },
                        def_esp_base: {
                            type: "integer",
                            example: 50
                        },
                        velocidad_base: {
                            type: "integer",
                            example: 90
                        }
                    },
                    example: {
                        nombre: "Pikachu",
                        nivel: 12,
                        tipo: "electrico",
                        ps_actuales: 30,
                        ps_totales: 35,
                        ataque_base: 55,
                        defensa_base: 40,
                        atq_esp_base: 50,
                        def_esp_base: 50,
                        velocidad_base: 90
                    }
                },
                movimiento: {
                    type: "object",
                    required: ["nombre", "tipo", "poder"],
                    properties: {
                        nombre: {
                            type: "string",
                            example: "Impactrueno"
                        },
                        tipo: {
                            type: "string",
                            enum: ["acero", "fuego", "electrico"],
                            example: "electrico"
                        },
                        poder: {
                            type: "integer",
                            example: 40
                        }
                    },
                    example: {
                        nombre: "Impactrueno",
                        tipo: "electrico",
                        poder: 40
                    }
                },
                addMovimientoandPokemon: {
                    type: "object",
                    required: ["id", "idMovimiento", "slot"],
                    properties: {
                        id: {
                            type: "integer",
                            example: 1
                        },
                        idMovimiento: {
                            type: "integer",
                            example: 3
                        },
                        slot: {
                            type: "integer",
                            minimum: 1,
                            maximum: 4,
                            example: 1
                        }
                    },
                    example: {
                        id: 1,
                        idMovimiento: 3,
                        slot: 1
                    }
                }
            }
        }
    },
    apis: [path.join(__dirname, '../routes/**/*.js')],
};


module.exports = swaggerJsdoc(options)