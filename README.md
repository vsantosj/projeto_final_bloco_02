
# Performance Goal Check — Bloco 02

## Projeto desenvolvido durante bootcamp fullstack JavaScript da [Generation Brasil](https://brazil.generation.org/) . 

Este projeto implementa o módulo de **Categorias** de uma farmácia utilizando **NestJS** e **TypeORM**, com operações CRUD completas.

## Tecnologias utilizadas
- [NestJS](https://nestjs.com/) - Framework Node.js
- [TypeORM](https://typeorm.io/) - ORM para manipulação de banco de dados
- [PostgreSQL](https://www.postgresql.org/) - Banco de dados relacional
- [Insomnia](https://insomnia.rest/) - Testes de API

## Funcionalidades
Criar uma nova categoria

- Listar todas as categorias

- Buscar categoria por ID

- Buscar categoria por nome

- Atualizar categoria existente

- Deletar categoria

## ⚙️ Instalação e Execução

``` bash
# Instalar dependências
npm install

# Executar o servidor em modo desenvolvimento
npm run start:dev

# Mude para a branch 02_CRUD_Categoria
git checkout 02_CRUD_Categoria
```
## Configuração do Banco de Dados
### No arquivo .env, configure:
```bash
DB_HOST=localhost
DB_PORT=porta_banco
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco
```
## Exemplos de requisição

### Criar Categoria (POST)

```
{
  "name": "Medicamentos",
  "description": "Produtos relacionados a remédios e tratamentos",
  "type": "Produto",
  "isActive": true
}
```
### Atualizar Categoria (PUT)
```
{
  "id": 1,
  "name": "Medicamentos Controlados",
  "description": "Medicamentos que exigem prescrição médica",
  "type": "Produto",
  "isActive": true
}
