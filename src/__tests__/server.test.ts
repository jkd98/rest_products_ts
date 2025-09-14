/* describe('Nuestro primer test',()=>{
    //test() o  it()
    it('Debe revisar que 1 + 1 sean 2',()=>{
        expect(1+1).toBe(2)
    })

    it('Debe revisar que 1 + 1 no sea 3',()=>{
        expect(1+1).not.toBe(3)
    })
}) */

import { connectDB } from "../server";
import db from "../config/db";


//mock : Se utiliza para simular el comportaiento de modulos, funciones u objetos
jest.mock('../config/db') // creación del mock
describe('connect db', () => {
    it('should handle database connection error', async () => {
        // esto crea una funcion y se le  pasa la db(objeto a espiar) y el comportamiento que deseamos observar
        jest.spyOn(db,'authenticate').mockRejectedValueOnce(new Error('Hubo un error al conectar la base de datos'))
        
        const consoleSpy = jest.spyOn(console,'log') // esperar por un objeto de console, el metodo log

        await connectDB()

        expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('error al conectarse a DB')
        )

    })
})