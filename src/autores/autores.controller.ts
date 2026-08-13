import { Body, Controller, Post, Get, Param, ParseIntPipe} from '@nestjs/common';
import { CreateAutoresDto } from './dto/create-autores.dto';
import { AutoresService } from './autores.service';

@Controller('autores')
export class AutoresController {
    constructor(private readonly autoresService: AutoresService) {}

    @Post()
    criar(@Body() createAutoresDto: CreateAutoresDto){
        return this.autoresService.criar(createAutoresDto)
    }

    @Get()
    listarTodos(){
        return this.listarTodos()
    }

    @Get(': id')
    buscarPorId(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.buscarPorId(id)
    }
}
