import { Router } from 'express'
import {body, param} from 'express-validator'
import { createProduct, deleteProduct, getProducts, getProductsById, updateAvailability, updateProduct } from './Handlers/product'
import { handleInputErrors } from './middleware'

const router = Router()
/** 
 * @swagger 
 * components:
 *      schemas:
 *          Product:
 *              type: object
 *              properties:
 *                  id:
 *                      type: integer
 *                      description: The Product ID
 *                      example: 1
 *                  name:
 *                      type: string
 *                      description: The Product name
 *                      example: Monitor Curvo de 49 pulgadas
 *                  price:
 *                      type: number    
 *                      description: The Product Price    
 *                      exapmple: 300
 *                  availability:
 *                      type: boolean
 *                      description: The Product Availability
 *                      example: true 
 */

/**
 * @swagger
 * /api/products:
 *      get:
 *          summary: Get a list of products
 *          tags:
 *              - Products
 *          description: Return a list of products
 *          responses: 
 *              200:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                             type: array
 *                             items:  
 *                                 $ref: '#/components/schemas/Product' 
 */
router.get('/', getProducts)
/**
 * @swagger
 * /api/products/{id}:
 *  get:
 *      summary: Get a product by ID
 *      tags:
 *          - Products
 *      description: Return a product based on its unique id
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer 
 *      responses:
 *          200:
 *              description: Successful Response
 *              content:
 *                  application/json:
 *                      schema:
 *                           $ref: '#/components/schemas/Product' 
 *          404:
 *              description: Not found
 *          400:
 *              description: Bad request - Invalid ID
 */

router.get('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    getProductsById)
    
/**
 * @swagger
 * /api/products:
 *  post:
 *      summary: Create a new product
 *      tags:
 *          - Products
 *      description: Returns a new record in the database
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Monitor Curvo 49 pulgadas"
 *                          price:
 *                              type: number
 *                              example: 399
 *      responses:
  *          201:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad Request - invalid input data
 */
router.post('/', 
    
    //Validacion
    body('name')
        .notEmpty().withMessage('El nombre de Producto no puede ir vacio'),
       
    body('price')
        .isNumeric().withMessage('El Precio debe de ser un numero')
        .notEmpty().withMessage('El Precio de Producto no puede ir vacio')
        .custom(value => value > 0).withMessage('El Precio no es valido'),
       
    handleInputErrors,    
    createProduct
)


/**
 * @swagger
 * /api/products/{id}:
 *  put:
 *      summary: Updates a product with user input
 *      tags:
 *          - Products
 *      description: Returns the updated product
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to update
 *          required: true
 *          schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "Monitor Curvo 49 pulgadas"
 *                          price:
 *                              type: number
 *                              example: 399
 *                          availability:
 *                              type: boolean
 *                              example: true
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad Request - Invalid ID or invalid input data
 *          404:
 *              description: Product not found
 */


router.put('/:id',
  //Validacion
    param('id').isInt().withMessage('ID no valido'),
    body('name')
        .notEmpty().withMessage('El nombre de Producto no puede ir vacio'),
       
    body('price')
        .isNumeric().withMessage('El Precio debe de ser un numero')
        .notEmpty().withMessage('El Precio de Producto no puede ir vacio')
        .custom(value => value > 0).withMessage('El Precio no es valido'),
    body('availability')
       .isBoolean().withMessage('El valor de disponibilidad debe ser booleano'),
    handleInputErrors,    
    updateProduct    

)
/**
 * @swagger
 * /api/products/{id}:
 *  patch:
 *      summary: Update Product availability
 *      tags:
 *          - Products
 *      description: Returns the updated availability
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to retrieve
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad Request - Invalid ID 
 *          404:
 *              description: Product not found
 *          
 * 
 */

router.patch('/:id',
   param('id').isInt().withMessage('ID no valido'),
   handleInputErrors,
   updateAvailability
)

/**
 * @swagger
 * /api/products/{id}:
 *  delete:
 *      summary: Deletes a Product by a given ID
 *      tags:
 *          - Products
 *      description: Return a confirmation mesage
 *      parameters:
 *        - in: path
 *          name: id
 *          description: The ID of the product to delete
 *          required: true
 *          schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: string
 *                          value: Producto Eliminado                    
 *          400:
 *              description: Bad Request - Invalid ID 
 *          404:
 *              description: Product not found
 */

router.delete('/:id', 
      param('id').isInt().withMessage('ID no valido'),
   handleInputErrors,
   deleteProduct
)

export default router