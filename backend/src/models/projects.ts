import { Table, Model, Column, DataType } from "sequelize-typescript";

@Table({
    tableName: "projects",
})

export default class Project extends Model {

    @Column({
        type: DataType.STRING,
    })
    declare title: string;

    @Column({
        type: DataType.STRING,
    })
    declare name: string;

    @Column({
        type: DataType.STRING,
    })
    declare description: string;

    @Column({
        type: DataType.STRING,
    })
    declare imageUrl: string;

    @Column({
        type: DataType.STRING,
    })
    declare repositoryUrl: string;

    @Column({
        type: DataType.STRING,
    })
    declare demoUrl: string;


}   