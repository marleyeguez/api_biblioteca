import { Injectable } from '@nestjs/common';
import { ResultSetHeader } from 'mysql2';
import { CreateLivroDto } from './dto/create-livro.dto';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class LivrosService {
    // Injetamos o DatabaseService dentro do LivrosService,
    // Assim não precisamos criar manualmente uma instancia de outra classe
    constructor (private readonly databaseService:DatabaseService){}

    async criar (createLivroDto : CreateLivroDto){
        // Aqui estamos desestruturando o DTO para que a gente receba os valores
        const { titulo, autor, ano, disponivel } = createLivroDto;

        // O comando SQL que fará a inserção das informações no nosso banco de dados
        const sql = `
        INSERT INTO livro (
        titulo, autor, ano, disponivel
        )
        VALUES (?, ?, ?, ?)
        `;

        // Executa o INSERTY
        const resultado = await this.databaseService.query(sql, [
            titulo, autor, ano, disponivel
        ]) as ResultSetHeader;

        return {
            mensagem: 'Livro cadastrado com sucesso',
            livro: {
                id: resultado.insertId,
                titulo,
                autor,
                ano,
                disponivel
            }
        };
    }
}
