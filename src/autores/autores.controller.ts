import { Body, Controller, Post, Get, Param, ParseIntPipe, Put, Delete} from '@nestjs/common';
import { CreateAutoresDto } from './dto/create-autores.dto';
import { AutoresService } from './autores.service';
import { updateAutoresDto } from './dto/update-autores.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Autores')
@Controller('autores')
export class AutoresController {
    constructor(private readonly autoresService: AutoresService) {}

    @Post()
    @ApiOperation({
        summary: 'Adicionar um novo autor'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor adicionado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Falha em adicionar autor'
    })
    criar(@Body() createAutoresDto: CreateAutoresDto){
        return this.autoresService.criar(createAutoresDto)
    }

    @Get()
     @ApiOperation({
        summary: 'Lista de todos autores'
    })
    @ApiResponse({
        status: 201,
        description: 'Sucesso em listar autores'
    })
    @ApiResponse({
        status: 404,
        description: 'Falha em listar autores'
    })
    listarTodos(){
        return this.autoresService.listarTodos()
    }

    @Get(':id')
     @ApiOperation({
        summary: 'Buscar autores por ID'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor achado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Falha em buscar autor'
    })
    buscarPorId(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.autoresService.buscarPorId(id)
    }

    @Put(':id')
     @ApiOperation({
        summary: 'Atualizar informações do autor'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor atualizado com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Falha em atualizar autor'
    })
    atualizar(@Param('id') id: number, @Body() dados: updateAutoresDto){
        return this.autoresService.atualizar(id, dados)
    }

    @Delete(':id')
     @ApiOperation({
        summary: 'Remover um autor'
    })
    @ApiResponse({
        status: 201,
        description: 'Autor removido com sucesso'
    })
    @ApiResponse({
        status: 404,
        description: 'Falha em remover autor'
    })
    remover(@Param('id') id: number){
        return this.autoresService.remover(id)
    }
}
