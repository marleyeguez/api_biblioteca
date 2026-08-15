import { IsBoolean, IsInt, IsNotEmpty, IsString, Max} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateLivroDto {
    @IsString()
    @IsNotEmpty()   
    // ApiProperty serve para informar um exemplo de preenchimento para este campo.
    @ApiProperty({
        example: 'Dom Casmurro',
        description: 'Titulo do livro'
    })
    titulo: string;              
    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        example: 'Machado de assis',
        description: 'Autor do livro'
    })
    autor: string;
    @IsInt()
    @Max(2100, {message: "O ano deve ser menor ou igual a 2100"})
    @ApiProperty({
        example: 2000,
        description: 'Ano do livro'
    })
    ano: number;
    @IsBoolean()
    @ApiProperty({
        example: true,
        description: 'Disponibilidade do livro'
    })
    disponivel: boolean;
}