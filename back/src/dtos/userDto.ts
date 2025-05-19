export interface UserDto {
    id: number;
    name: string;
    email: string;
}

export interface UserRegisterDto {
    id: number;
    name: string;
    email: string;
    birthday: Date;
    nDni: number;
    credentialsId: number;
    username: string;
    password: string;
}
