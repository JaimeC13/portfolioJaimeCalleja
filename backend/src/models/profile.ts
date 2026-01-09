import { Table, Column, Model, DataType, Default } from "sequelize-typescript";



@Table({
    tableName: "profiles",
})

export default class Profile extends Model {


    @Column({
        type: DataType.STRING,
    })
    declare name: string;

    @Column({
        type: DataType.STRING,
    })
    declare title: string;

    @Column({
        type: DataType.STRING,
    })
    declare firstParagraph: string;

    @Column({
        type: DataType.TEXT,  
    })
    declare secondParagraph: string;

     @Column({
        type: DataType.TEXT,  
    })
    declare thirdParagraph: string;

    @Column({
        type: DataType.STRING,
    })
    declare profileImageUrl: string;

    @Column({
        type: DataType.STRING,
    })
    declare cvUrl: string;

    @Column({
        type: DataType.STRING,
    })
    declare socialMedia: string;


    @Column({
        type: DataType.STRING,
    })
    declare email: string;

    @Column({
        type: DataType.STRING,
    })
    declare phone: string;

}