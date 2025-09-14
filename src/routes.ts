import { Router } from "express";
import { createProduct, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from "./handlers/product";
import { body, param } from "express-validator";
import { handleInputErrors } from "./midleware";

const router = Router();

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
 *                      description: The Product price
 *                      example: 300
 *                  availability:
 *                      type: boolean
 *                      description: The Product availability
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
 *                              type: array
 *                              items:
 *                                  $ref: '#/components/schemas/Product'
 */
router.get('/', getProducts);

/**
 * @swagger
 * /api/products:
 *      post:
 *          summary: Creates a new Product
 *          tags:
 *              - Products
 *          description: Returns a new record in the database
 *          requestBody:
 *              required: true
 *              content: 
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name: 
 *                                  type: string
 *                                  example: 'Monitor Curvo 49 pulgadas'
 *                              price:
 *                                  type: number
 *                                  example: 399
 *          responses:
 *              201:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad Request - invalid input data
 */
router.post('/',
    body('name')
        .trim()
        .notEmpty().withMessage('El nombre del producto no puede ir vacío.'),
    body('price')
        .isNumeric().withMessage('El valor no es válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacío.')
        .custom((val) => val > 0).withMessage('El precio debe ser mayor a 0'),
    handleInputErrors,
    createProduct
);


/**
 * @swagger
 * /api/products/{id}:
 *      get:
 *          summary: Get a product by ID
 *          tags:
 *              - Products
 *          description: Return a product by ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: The ID of the product to retrieve
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              404:
 *                  description: Not found
 *              400:
 *                  description: Bad request - Invalid ID
 * 
 */
router.get('/:id',
    param('id')
        .isInt().withMessage('ID no válido'),
    handleInputErrors,
    getProductById
);

/**
 * @swagger
 * /api/products/{id}:
 *      put:
 *          summary: Updates a product with user input
 *          tags:
 *              - Products
 *          description: Returns the updated product
 *          parameters:
 *              -   in: path
 *                  name: id
 *                  description: The ID of the product to retrieve
 *                  required: true
 *                  shema:
 *                      type: integer
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: 'Monitor IPS - Actualizado'
 *                              price:
 *                                  type: number
 *                                  example: 1499.99
 *                              availability:
 *                                  type: boolean
 *                                  example: true
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Invalid ID o Invalid input data
 *              404:
 *                  description: Product Not Found
 *              
 */
//Realiza modificaciones totales con lo que se envíe (reemplaza el objeto existente)
router.put('/:id',
    param('id')
        .isInt().withMessage('ID no válido'),
    handleInputErrors,
    body('name')
        .trim()
        .notEmpty().withMessage('El nombre del producto no puede ir vacío.'),
    body('price')
        .isNumeric().withMessage('El valor no es válido')
        .notEmpty().withMessage('El precio del producto no puede ir vacío.')
        .custom((val) => val > 0).withMessage('El precio debe ser mayor a 0'),
    body('availability')
        .isBoolean().withMessage('Valor para disponibilidad no válido'),
    handleInputErrors,
    updateProduct
);

/**
 * @swagger
 * /api/products/{id}:
 *      patch:
 *          summary: Update Product availability
 *          tags:
 *              - Products
 *          description: Resturn the updated availability
 *          parameters:
 *              -   in: path
 *                  name: id
 *                  description: The ID of the product to update
 *                  required: true
 *                  shema:
 *                      type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Invalid ID
 *              404:
 *                  description: Product Not Found
 * 
 */
// Solo aplica los cambios sin afectar  a lod demas campos
router.patch('/:id',
    param('id')
        .isInt().withMessage('ID no válido'),
    handleInputErrors,
    updateAvailability
);

/**
 * @swagger
 * /api/products/{id}:
 *      delete:
 *          sumary: Delete a Product
 *          tags:
 *              - Products
 *          description: Return a message if product has ben deleted
 *          parameters:
 *              -   in: path
 *                  name: id
 *                  description: The ID of the product to delete
 *                  required: true
 *                  schema:
 *                      type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: object
 *                              properties:
 *                                  data: 
 *                                      type: string
 *              400:
 *                  description: Invalid ID
 *              404:
 *                  description: Product Not Found
 */
router.delete('/:id',
    param('id')
        .isInt().withMessage('ID no válido'),
    handleInputErrors,
    deleteProduct
);



export default router;