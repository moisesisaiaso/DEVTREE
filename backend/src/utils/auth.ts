import bcrypt from "bcrypt";

export class HashedPassword {
    static async hash(password: string) {
        return await bcrypt.hash(password, 10);
    }
}

export class VerifyPassword {
    static async compare(password: string, encryptedPassword: string) {
        return await bcrypt.compare(password, encryptedPassword);
    }
}
