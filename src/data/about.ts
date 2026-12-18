export type Fact = {
    label: string;
    value: string;
};

export const facts = [
    { label: "Miasto", value: "Złotów" },
    { label: "Praktyka", value: "4 lata" },
    { label: "Projekty", value: "60+ stron" },
    { label: "Fokus", value: "Front-end, AI" },
] satisfies Fact[];
