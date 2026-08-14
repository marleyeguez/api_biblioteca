import { Body, Controller, Post, Get, Param, ParseIntPipe, Put, Delete} from '@nestjs/common';
import { CreateAutoresDto } from './dto/create-autores.dto';
import { AutoresService } from './autores.service';
import { updateAutoresDto } from './dto/update-autores.dto';

@Controller('autores')
export class AutoresController {
    constructor(private readonly autoresService: AutoresService) {}

    @Post()
    criar(@Body() createAutoresDto: CreateAutoresDto){
        return this.autoresService.criar(createAutoresDto)
    }

    @Get()
    listarTodos(){
        return this.autoresService.listarTodos()
    }

    @Get(':id')
    buscarPorId(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.autoresService.buscarPorId(id)
    }

    @Put(':id')
    atualizar(@Param('id') id: number, @Body() dados: updateAutoresDto){
        return this.autoresService.atualizar(id, dados)
    }

    @Delete(':id')
    remover(@Param('id') id: number){
        return this.autoresService.remover(id)
    }
}
