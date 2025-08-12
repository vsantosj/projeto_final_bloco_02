import { Category } from './../entities/category.entity';
import { HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";

@Injectable()
export class CategoryService {

    constructor(
        @InjectRepository(Category)
        private categoryRepository: Repository<Category>
    ) { }

    async findAll(): Promise<Category[]> {
        const categories = await this.categoryRepository.find();

        if (categories.length === 0) {
            throw new HttpException("Nenhuma categoria encontrada.", HttpStatus.NOT_FOUND);
        }

        return categories;
    }

    async findById(id: number): Promise<Category> {
        const category = await this.categoryRepository.findOne({ where: { id } });

        if (!category) {
            throw new NotFoundException(`Categoria com ID: ${id} não foi encontrada!`);
        }

        return category;
    }

    async findByName(name: string): Promise<Category[]> {
        const trimmedName = name.trim();

        if (!name || trimmedName === '') {
            throw new HttpException('Nome é obrigatório para busca', HttpStatus.BAD_REQUEST);
        }
        const categories = await this.categoryRepository.find({
            where: {
                name: ILike(`%${trimmedName}%`)
            }
        })

        if (categories.length === 0) {
            throw new HttpException(
                `Nenhuma categoria encontrada com o nome: ${trimmedName}`,
                HttpStatus.NOT_FOUND
            );
        }
        return categories;
    }

    async create(category: Category): Promise<Category> {
        const trimmedName = category.name.trim();

        if (!category.name || trimmedName === '') {
            throw new HttpException('Nome da categoria é obrigatório', HttpStatus.BAD_REQUEST);
        }

        if(!category.type || category.type.trim() === ''){
            throw new HttpException('Tipo da categoria é obrigatório', HttpStatus.BAD_REQUEST);
        }
        // Verifica se nome já existe
        const existsByName = await this.categoryRepository.findOne({
            where: { name: trimmedName }
        });

        if (existsByName) {
            throw new HttpException(
                `Categoria com nome: ${trimmedName} já existe`,
                HttpStatus.CONFLICT
            );
        }

        if (category.id) {
            const existsById = await this.categoryRepository.findOne({
                where: { id: category.id }
            });

            if (existsById) {
                throw new HttpException(
                    `Categoria com ID: ${category.id} já existe!`,
                    HttpStatus.CONFLICT
                );
            }
        }
        // Salva sem espaço no inicio e fim
        category.name = trimmedName;

        return await this.categoryRepository.save(category);
    }

    async update(category: Category): Promise<Category> {
        const trimmedName = category.name.trim();

        if (!category.id) {
            throw new HttpException(
                'ID da categoria é obrigatório',
                HttpStatus.BAD_REQUEST
            );
        }

        if (!category.name || trimmedName === '') {
            throw new HttpException('Nome da categoria é obrigatório', HttpStatus.BAD_REQUEST);
        }

        await this.findById(category.id);

        const existsByName = await this.categoryRepository.findOne({
            where: { name: trimmedName }
        });

        if (existsByName && existsByName.id !== category.id) {
            throw new HttpException(
                `Categoria com nome: ${trimmedName} já existe`,
                HttpStatus.CONFLICT
            );
        }

        category.name = trimmedName;

        return await this.categoryRepository.save(category);
    }

    async delete(id: number): Promise<DeleteResult> {
        await this.findById(id);
        return await this.categoryRepository.delete(id);
    }
}
