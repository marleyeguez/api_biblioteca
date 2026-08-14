import { IsOptional, IsInt, IsString } from "class-validator";

export class updateAutoresDto {
    @IsOptional()
    @IsString()
    nome?: string
    @IsOptional()
    @IsString()
    nacionalidade?: string
    @IsOptional()
    @IsInt()
    ano_nascimento?: number
}