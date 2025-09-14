import { DataTypes } from "sequelize";
import { Table, Model, Column, Default } from "sequelize-typescript";
//

@Table({
    tableName: 'products'
})

export class Product extends Model {
    @Column({
        type: DataTypes.STRING(100)
    })
    declare name: string;

    @Column({
        type: DataTypes.FLOAT
    })
    declare price: number;

    @Default(true)
    @Column({
        type: DataTypes.BOOLEAN
    })
    declare availability: boolean;
}

