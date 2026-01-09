

export interface profileInterface {
    id?: number;
    name: string;
    title: string;
    shortDescription: string;
    profileImageUrl: string;
    cvUrl: string;
    socialMedia: string;
    email: string;
    phone: string;
}

export interface projectsInterface {
    id?: number;
    title: string;
    name: string;
    description: string;
    imageUrl: string;
    repositoryUrl: string;
    demoUrl: string;
}

export interface technologyInterface {
    id?: number;
    name: string;
    iconUrl: string;
}