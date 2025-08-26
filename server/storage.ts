import { ToolType, Usage } from '../shared/schema';

export interface IStorage {
  // Usage tracking (in-memory only, no persistence needed for demo)
  getUsageCount(tool: ToolType): Promise<number>;
  incrementUsage(tool: ToolType): Promise<void>;
  resetUsage(tool: ToolType): Promise<void>;
  
  // Pro user validation
  validateProUser(username: string, password: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private usage: Map<ToolType, number> = new Map();
  
  // Demo Pro credentials
  private readonly PRO_CREDENTIALS = {
    username: 'prouser606',
    password: 'tUChSUZ7drfMkYm'
  };

  async getUsageCount(tool: ToolType): Promise<number> {
    return this.usage.get(tool) || 0;
  }

  async incrementUsage(tool: ToolType): Promise<void> {
    const current = this.usage.get(tool) || 0;
    this.usage.set(tool, current + 1);
  }

  async resetUsage(tool: ToolType): Promise<void> {
    this.usage.set(tool, 0);
  }

  async validateProUser(username: string, password: string): Promise<boolean> {
    return username === this.PRO_CREDENTIALS.username && 
           password === this.PRO_CREDENTIALS.password;
  }
}

export const storage = new MemStorage();