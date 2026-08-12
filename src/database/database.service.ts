import { Injectable } from '@nestjs/common'; // Faz com que a classe possa ser injetada em outras classes
import { ConfigService } from '@nestjs/config'; // Acessa o .env
import { createPool, Pool } from 'mysql2/promise';// Deciratir oara a criação de banco de dados


@Injectable()
export class DatabaseService {
    // O Pool gerencia um conjunto de conexões com o banco
    private readonly pool: Pool;
    // O Constructor é um injetor de dependencia, logo, ele está buscando as variaveis do arquivo .env para que possamos criar a conexãp 
    constructor(private readonly configService: ConfigService) {
        this.pool = createPool({
            // estamos inserindo os dados para a criação da conexão do banco de dados com base nas variaveis que criamos no arquivo . env, atraves do congig service
            host: this.configService.get<string>("DB_HOST"),
            // Usamos o "Number" neste caso, pois todas as variaveis do .env são lidas como texto, assim, trasformamos a porta em numero.
            port: Number(this.configService.get<string>("DB_PORT")),
            user: this.configService.get<string>("DB_USER"),
            password: this.configService.get<string>("DB_PASSWORD"),
            database: this.configService.get<string>("DB_NAME"),
        });
    }
    
    // Método generico que poderá ser utilizado pelos services para executar comandos SQL (como INSERT, DELETE, etc)
    async query(sql: string, valores: any[] = []) {
        // Executa o comando SQL com os valores recebidos.
        const [resultado] = await this.pool.execute(sql, valores);
        // Retorna o resultado da consulta.
        return resultado;
    }
}
