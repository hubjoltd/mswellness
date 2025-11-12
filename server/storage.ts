// This is an offline-first wellness app
// All data is stored in localStorage on the client
// No server-side storage is needed

export interface IStorage {
  // Placeholder for future server-side features if needed
}

export class MemStorage implements IStorage {
  constructor() {
    // Offline-first app - no server storage needed
  }
}

export const storage = new MemStorage();
