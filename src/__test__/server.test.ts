
import  {conectDB} from '../server'
import db from '../config/db'




jest.mock('../config/db')

describe('conectDB', () => {
   it('should handle database connection errors', async () => {
         jest.spyOn(db, 'authenticate')
             .mockRejectedValue(new Error('Hubo un error al conectar a la BD'))
         const consoleSpy = jest.spyOn(console, 'log')    

         await conectDB()

         expect(consoleSpy).toHaveBeenCalledWith(
            expect.stringContaining('Hubo un error al conectar a la BD')
         )
   })
})