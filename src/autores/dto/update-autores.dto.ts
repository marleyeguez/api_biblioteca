import { IsOptional, IsInt, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class updateAutoresDto {
    @IsOptional()
    @IsString()
    @ApiProperty({
        example: 'Ludovico nao curunocuru',
        description: 'Nome atualizado do autor'
    })
    nome?: string
    @IsOptional()
    @IsString()
    @ApiProperty({
        example: 'Noruegues',
        description: 'Nacionalidade atualizado do autor'
    })
    nacionalidade?: string
    @IsOptional()
    @IsInt()
    @ApiProperty({
        example: 2001,
        description: 'Ano de nascimento atualizado do autor'
    })
    ano_nascimento?: number
}