import {Request, Response} from 'express'
import Product from '../models/Product.model'


export const getProducts = async (req: Request, res: Response)=>{
  const products = await Product.findAll({
            order: [
                ['id', 'DESC']
            ],
           // attributes:{exclude: ['createdAt', 'updatedAt']}
        })
    res.json({ data: products })
}
export const getProductsById = async (
    req: Request<{ id: string }>,
    res: Response
) => {
        const { id } = req.params
        const product = await Product.findByPk(id)
        if(!product){
            return res.status(404).json({error: 'Producto no encontrado'})
        }
        res.json({ data: product })
}

export const createProduct = async (req : Request, res: Response)=>{
   const product = await Product.create(req.body)
      res.status(201).json({data: product})
}

export const updateProduct = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    const { id } = req.params

    const product = await Product.findByPk(id)

    if (!product) {
        return res.status(404).json({
            error: 'Producto no encontrado'
        })
    }

    await product.update(req.body)
    await product.save()

    res.json({ data: product })
}

export const updateAvailability = async (
    req: Request<{ id: string }>,
    res: Response
) => {
    const { id } = req.params    
//  if (typeof id !== 'string') {
//                 return res.status(400).json({ error: 'ID inválido' })
//             }
        const product = await Product.findByPk(id)
        if(!product){
            return res.status(404).json({error: 'Producto no encontrado'})
        }

        //Actualizar el producto
        product.availability = !product.availability
        await product.save()
        res.json({ data: product })
    
    }

export const deleteProduct = async (
    req: Request<{ id: string }>,
    res: Response
) =>{
    const { id } = req.params    
    
        const product = await Product.findByPk(id)
        if(!product){
            return res.status(404).json({error: 'Producto no encontrado'})
        }

        await product.destroy()//ELimina el producto de la base de datos
        res.json({ data: 'Producto eliminado' })
}