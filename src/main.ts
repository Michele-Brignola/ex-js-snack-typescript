// Snack 1
let datoGenerico: unknown;
if (typeof datoGenerico === "string") {
   console.log(datoGenerico.toUpperCase());
} else if (typeof datoGenerico === "number") {
   console.log(datoGenerico * 2);
} else if (typeof datoGenerico === "boolean") {
   console.log(datoGenerico ? "Sì" : "No");
} else if (datoGenerico === null) {
   console.log("Il dato è vuoto");
} else if (datoGenerico instanceof Array) {
   console.log(datoGenerico.length);
} else {
   console.log("Tipo non supportato");
}

// Snack 2
type Dipendente = {
   nome: string;
   cognome: string;
   annoNascita: number;
   sesso: "m" | "f";
   anniDiServizio: number[];
   readonly emailAziendale: string;
   contratto: "indeterminato" | "determinato" | "freelance";
};

// Snack 3
type Developer = Dipendente & {
   livelloEsperienza: "Junior" | "Mid" | "Senior";
   linguaggi?: string[];
   certificazioni: string[];
};

type ProjectManager = Dipendente & {
   teamSize: null | number;
   budgetGestito?: number;
   stakeholderPrincipali: string[];
};

type Team = {
   nome: string;
   progettoAttuale: null | string;
   budget: number;
   membri: [ProjectManager, Developer, ...Developer[]];
};
