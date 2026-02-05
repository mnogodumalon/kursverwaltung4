// AUTOMATICALLY GENERATED TYPES - DO NOT EDIT

export interface Instructors {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    name?: string;
    email?: string;
    phone?: string;
    specialty?: string;
  };
}

export interface Participants {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    name?: string;
    email?: string;
    phone?: string;
    birthdate?: string; // Format: YYYY-MM-DD oder ISO String
  };
}

export interface Rooms {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    name?: string;
    building?: string;
    capacity?: number;
  };
}

export interface Courses {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    title?: string;
    description?: string;
    start_date?: string; // Format: YYYY-MM-DD oder ISO String
    end_date?: string; // Format: YYYY-MM-DD oder ISO String
    max_participants?: number;
    price?: number;
    instructor?: string; // applookup -> URL zu 'Instructors' Record
    room?: string; // applookup -> URL zu 'Rooms' Record
  };
}

export interface Registrations {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    participant?: string; // applookup -> URL zu 'Participants' Record
    course?: string; // applookup -> URL zu 'Courses' Record
    registration_date?: string; // Format: YYYY-MM-DD oder ISO String
    paid?: boolean;
  };
}

export const APP_IDS = {
  INSTRUCTORS: '6984b78fa03ff0e6e50ead51',
  PARTICIPANTS: '6984b78ff2aa72a9d379b66b',
  ROOMS: '6984b7904f02580dc2e67acd',
  COURSES: '6984b7909d2efdd7297fcc53',
  REGISTRATIONS: '6984b791b2c4109a5c6add3c',
} as const;

// Helper Types for creating new records
export type CreateInstructors = Instructors['fields'];
export type CreateParticipants = Participants['fields'];
export type CreateRooms = Rooms['fields'];
export type CreateCourses = Courses['fields'];
export type CreateRegistrations = Registrations['fields'];