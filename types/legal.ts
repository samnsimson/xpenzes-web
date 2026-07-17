export interface LegalSection {
    heading: string;
    body: string[];
}

export interface LegalDocument {
    title: string;
    lastUpdated: string;
    intro: string;
    sections: LegalSection[];
}
