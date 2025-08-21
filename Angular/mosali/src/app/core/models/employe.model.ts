
export interface Employe {
    id?:string;
    fullname: string;
    email: string;
    phone: string;
    sexe: string;
    adress: {
        rue: string;
        numero: string;
        cp: string;
        ville: string;
        pays: string;
    };
    hobbies: string[];
}