import { Injectable } from '@nestjs/common';
import { ResultSetHeader } from 'mysql2';
import { CreateAutoresDto } from './dto/create-autores.dto';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class AutoresService {

     constructor (private readonly databaseService:DatabaseService){}

    async criar (createAutoresDto: CreateAutoresDto){
        const {nome, nacionalidade, ano_nascimento} = createAutoresDto;

        const sql = `
        INSERT INTO autores (
        nome, nacionalidade, ano_nascimento
        )
        VALUES (?, ?, ?)
        `

        const resultado = await this.databaseService.query(sql, [
            nome, nacionalidade, ano_nascimento
        ]) as ResultSetHeader;

        return {
            mensagem: 'Autor cadastrado com sucesso',
            autores: {
                id: resultado.insertId,
                nome,
                nacionalidade,
                ano_nascimento
            }
        };
    }
}
