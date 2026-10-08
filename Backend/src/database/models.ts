// NOTE: Should match the table formats in PostGreSQL
// NOTE: Use "snake_case" for column names in postgreSQL tables
// NOTE: Use "camelCase" for column names in Typescript models 
export type UserModel = {
  userId: number;
  email: string;
  passwordHash: string;
  creationDate: Date;
};

export type OrganizerModel = {
  organizerId: number;
  orgName: string;
  description: string;
  joined: Date;
};


