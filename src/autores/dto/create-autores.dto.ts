import { IsInt, IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
export class CreateAutoresDto {
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        example: 'Ludovico cururu',
        description: 'Nome do autor'
    })
    nome: string
    @IsNotEmpty()
    @IsString()
    @ApiProperty({
        example: 'Angolaino',
        description: 'Nacionalidade do autor'
    })
    nacionalidade: string
    @IsNotEmpty()
    @IsInt()
    @ApiProperty({
        example: 2007,
        description: 'Ano de nascimento do autor'
    })
    ano_nascimento: number
}