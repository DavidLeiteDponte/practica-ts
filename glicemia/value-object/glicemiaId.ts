export class GlicemiaId {
    private readonly value: string;

    private constructor(value: string) {
        this.value = value;
        if (!this.isEnsured()) {
            throw new Error("GlicemiaId must have a valid value.");
        }
    }

    isEnsured(): boolean {
        return !!this.value;
    }

    public static create(value: string): GlicemiaId {
        // Aquí puedes agregar validaciones para el formato del ID si es necesario
        return new GlicemiaId(value);
    }

    public getValue(): string {
        return this.value;
    }
}