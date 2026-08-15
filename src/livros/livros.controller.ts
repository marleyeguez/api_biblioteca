import { Controller, Body, Post, Get, Param, ParseIntPipe, Put, Delete} from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { LivrosService } from './livros.service';
import { updateLivroDto } from './dto/update-livro.dto';
import { ApiTags, ApiResponse, ApiOperation } from '@nestjs/swagger';

@ApiTags('Livros') // Coloca uma Tag chamada "Livros"
@Controller('livros')
export class LivrosController {
    // Injetamos o LivrosService como dependencia para o controller acessar
    constructor (private readonly livrosService : LivrosService){}
    
    //Define o endpoint POST/livros
    @Post()
    // O ApiOperation serve para dizer a ação que o endpoint faz, qual o proposito dele
    @ApiOperation({
        summary: 'Cadastrar um novo livro'
    })
    @ApiResponse({
        status: 201,
        description: 'Livro cadastrado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Não foi possivel cadastrar o livro'
    })
    criar(@Body() createLivroDto : CreateLivroDto){
        // O @Body os dados enviados no corpo da requisição
        // O DTO define como esses dados deverão ser validados.
        return this.livrosService.criar(createLivroDto);
    }
    
    // Define o endpoint GET/livros
    @Get()
    @ApiOperation({
        summary: 'Retorna todos os livros cadastrados'
    })
    @ApiResponse({
        status: 201,
        description: 'Lista de livros retonada com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Não foi possivel retornar a lista de livros'
    })
    listarTodos(){
        return this.livrosService.listarTodos();
    };

    // Define o endpoint GET/livros/:id
    @Get(':id')
    @ApiOperation({
        summary: 'Localizar um livro pelo ID'
    })
    @ApiResponse({
        status: 201,
        description: 'Livro encontrado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Livro não encontrado'
    })
    buscaPorId(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.livrosService.buscaPorId(id);
    }
    
    // Define o endpoint PUT/livros/:id
    @Put(':id')
    @ApiOperation({
        summary: 'Atualizar livro pelo ID'
    })
    @ApiResponse({
        status: 201,
        description: 'Livro atualizado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Não foi possivel atualizar o livro'
    })
    atualizar(@Param('id') id: number, @Body() dados:updateLivroDto){
        return this.livrosService.atualizar(id, dados);
    }
    
    // Define o endpoint DELETE /livros/:id
    @Delete(':id')
    remover(@Param('id') id:number){
        return this.livrosService.remover(id);
    }
}

