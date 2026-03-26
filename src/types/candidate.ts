export interface CandidateEducation {
	level: string;
	address: string;
	major: string;
}

export interface CandidateExperience {
	address: string;
	from: Date | null;
	to: Date | null;
	position: string;
	description: string;
}

export interface Candidate {
	id: string;
	cvUrl: string;
	cvFile: File | null;
	avatarUrl: string;
	avatarFile: File | null;
	name: string;
	dob: Date | null;
	gender: string;
	area: string;
	phone: string;
	email: string;
	country: string;
	province: {
		code: number,
		name: string,
	} | null;
	ward: {
		code: number,
		name: string,
	} | null;
	address: string;
	educations: CandidateEducation[];
	applyDate: Date | null;
	candidateSource: string;
	empUsed: string | null;
	collaborator: string | null;
	refPeople: {
		name: string,
		phone: string,
		email: string,
		workpos: string,
		company: string
	}|null;
	referrer: string | null;
	recentWorkLocation: string;
	experiences: CandidateExperience[];
}