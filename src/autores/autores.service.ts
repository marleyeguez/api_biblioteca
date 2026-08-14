import { Injectable, NotFoundException } from '@nestjs/common';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { CreateAutoresDto } from './dto/create-autores.dto';
import { DatabaseService } from 'src/database/database.service';
import { updateLivroDto } from 'src/livros/dto/update-livro.dto';
import { updateAutoresDto } from './dto/update-autores.dto';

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
    };

    async listarTodos(){
        const resultado = await this.databaseService.query(
            'SELECT * FROM autores'
        )
        return resultado 
    };
   
    async buscarPorId(id: number) {
        const resultado = await this.databaseService.query(
        'SELECT * FROM autores WHERE id = ?', [id]
    ) as RowDataPacket[];

    if (resultado.length === 0){
        throw new NotFoundException(
                'Livro não encontrado'
            );
    } 
    return resultado[0]
 }

 async atualizar (id: number, dados:updateAutoresDto){
    await this.buscarPorId(id)

    await this.databaseService.query(
        'UPDATE autores SET nome = ?, nacionalidade = ?, ano_nascimento = ? WHERE id = ?',
        [dados.nome, dados.nacionalidade, dados.ano_nascimento, id]
    );
    return {
        mensagem: "Autor atualizado com sucesso"
    };
 }

 async remover(id:number){
    await this.buscarPorId(id)

    await this.databaseService.query(
        'DELETE FROM autores WHERE id = ?', [id]
    );

    return {
        mensagem: "Autor removido com sucesso"
    };
 }
}