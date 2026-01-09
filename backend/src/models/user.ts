import {Table, Model, Column, DataType, Default, BeforeCreate} from 'sequelize-typescript';

@Table({
    tableName: 'user',
})

export default class User extends Model {

    @Column({
        type: DataType.STRING,
    })
    declare code: string;

    @Column({
        type: DataType.STRING,
    })
    declare password: string;

    @BeforeCreate
    static hashPassword(user: User) {
        const bcrypt = require('bcryptjs');
        const salt = bcrypt.genSaltSync(10);
        user.password = bcrypt.hashSync(user.password, salt);

    }

    async checkPassword(passwordLogin: string): Promise<boolean> {
        const bcrypt = require('bcryptjs');
        return await bcrypt.compare(passwordLogin, this.password);
    }
}