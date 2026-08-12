import { IsInt, IsNotEmpty, IsString } from "class-validator";
export class CreateAutoresDto {
    @IsNotEmpty()
    @IsString()
    nome: string
    @IsNotEmpty()
    @IsString()
    nacionalidade: string
    @IsNotEmpty()
    @IsInt()
    ano_nascimento: number
}