import { Request, Response } from 'express';
//import { check, validationResult } from 'express-validator'

import { Product } from '../models/Product.model';


export const createProduct = async (req: Request, res: Response) => {
    try {
        // Validación
        /* await check('name').trim()
            .notEmpty().withMessage('El nombre del producto no puede ir vacío.').run(req);
        await check('price').trim()
            .isNumeric().withMessage('El valor no es válido')
            .notEmpty().withMessage('El precio del producto no puede ir vacío.')
            .custom((val) => val > 0).withMessage('El precio debe ser mayor a 0')
            .run(req);
        let errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        } */

        const product = await Product.create(req.body);
        res.status(201).json({ data: product });
    } catch (error) {
        console.log(error);
    }
}

export const getProducts = async (req: Request, res: Response) => {
    try {
        const products = await Product.findAll({
            order: [
                ['id', 'DESC']
            ],
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        })
        res.json({ data: products });
    } catch (error) {
        console.log(error)
    }
}

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        //const product = await Product.findOne({ where: { id } });
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }

        res.json({ data: product });
    } catch (error) {
        console.log(error);
    }
}

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }

        //Actualizar todos los campos
        await product.update(req.body); // Con este metodo evita la accion del PUT de modificar el objeto solo con los campos enviados
        await product.save();
        res.json({ data: product });
    } catch (error) {
        console.log(error);
    }
}

export const updateAvailability = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }

        //Actualizar 
        product.availability = !product.dataValues.availability; //Para evitar pasarle el campo en body
        await product.save();

        res.json({ data: product });
    } catch (error) {
        console.log(error);
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' })
        }

        //Eliminar
        await product.destroy();
        res.json({data:'Producto Eliminado'})

    } catch (error) {
        console.log(error);
    }
}