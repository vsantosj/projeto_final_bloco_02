import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity({ name: "tb_category" })
export class Category {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100, nullable: false })
    name: string;

    @Column({ length: 255, nullable: false })
    description: string;

    @Column({ length: 50, nullable: false })
    type: string;

    @Column({ default: false })
    isActive: boolean;

}
