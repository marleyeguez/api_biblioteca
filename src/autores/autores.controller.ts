import { Body, Controller, Post } from '@nestjs/common';
import { CreateAutoresDto } from './dto/create-autores.dto';
import { AutoresService } from './autores.service';

@Controller('autores')
export class AutoresController {
    constructor(private readonly autoresService: AutoresService) {}

    @Post()
    criar(@Body() createAutoresDto: CreateAutoresDto){
        return this.autoresService.criar(createAutoresDto)
    }
}
