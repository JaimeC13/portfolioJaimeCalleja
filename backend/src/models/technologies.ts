import { Table, Model, Column, DataType } from "sequelize-typescript";


@Table({
    tableName: "technologies",
})

export default class technologies extends Model {

    @Column({
        type: DataType.STRING,
    })
    declare name: string;

    @Column({
        type: DataType.STRING,
    })
    declare iconUrl: string;


}